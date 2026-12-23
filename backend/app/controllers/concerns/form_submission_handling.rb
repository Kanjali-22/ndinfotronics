module FormSubmissionHandling
  extend ActiveSupport::Concern

  included do
    rate_limit to: 8, within: 1.minute, with: :render_rate_limited
    rescue_from ActionDispatch::Http::Parameters::ParseError, with: :render_malformed_request
    rescue_from JSON::ParserError, with: :render_malformed_request
  end

  private

  def render_success(message)
    render json: { success: true, message: message }, status: :ok
  end

  def render_validation_errors(record)
    render json: {
      success: false,
      error: "Please correct the highlighted fields and try again.",
      errors: record.errors.to_hash.transform_values(&:first)
    }, status: :unprocessable_entity
  end

  def render_unavailable
    render json: {
      success: false,
      error: "Form submissions cannot be processed until email delivery is configured."
    }, status: :service_unavailable
  end

  def render_storage_failure
    render json: {
      success: false,
      error: "We could not save your submission. Please try again later."
    }, status: :service_unavailable
  end

  def render_delivery_failure
    render json: {
      success: false,
      error: "We could not process your submission. Please try again later."
    }, status: :bad_gateway
  end

  def render_rate_limited
    render json: {
      success: false,
      error: "Too many requests. Please wait a moment and try again."
    }, status: :too_many_requests
  end

  def render_malformed_request
    render json: {
      success: false,
      error: "The request could not be processed. Please send valid JSON."
    }, status: :bad_request
  end

  def render_spam_rejection
    render json: {
      success: false,
      error: "Unable to process this submission."
    }, status: :unprocessable_entity
  end

  def persist_inquiry
    Mongodb::Client.ensure_indexes!
    yield
  rescue Mongodb::Client::ConnectionError, BaseRepository::WriteError => error
    Rails.logger.error("[mongodb] #{error.class}")
    render_storage_failure
    nil
  end

  def deliver_inquiry(mailer)
    return true unless FormDelivery.configured?

    mailer.deliver_now
  rescue StandardError => error
    Rails.logger.error("[form_delivery] #{error.class}")
    true
  end
end
