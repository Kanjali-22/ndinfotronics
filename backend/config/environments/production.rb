require "active_support/core_ext/integer/time"

Rails.application.configure do
  config.enable_reloading = false
  config.eager_load = true
  config.consider_all_requests_local = false
  config.action_controller.perform_caching = true
  config.cache_store = :memory_store

  config.log_tags = [ :request_id ]
  config.logger = ActiveSupport::TaggedLogging.logger(STDOUT)
  config.log_level = ENV.fetch("RAILS_LOG_LEVEL", "info")
  config.silence_healthcheck_path = "/api/v1/health"
  config.active_support.report_deprecations = false

  config.active_job.queue_adapter = :async
  config.i18n.fallbacks = true

  config.action_mailer.default_url_options = { host: ENV.fetch("APP_HOST", "example.com") }
  config.action_mailer.raise_delivery_errors = true

  config.assume_ssl = ENV.fetch("ASSUME_SSL", "true") == "true"
  config.force_ssl = ENV.fetch("FORCE_SSL", "true") == "true"
  config.ssl_options = {
    redirect: {
      exclude: ->(request) { request.path == "/api/v1/health" }
    }
  }

  # Render health checks and public traffic arrive with the service hostname.
  config.hosts << ENV["RENDER_EXTERNAL_HOSTNAME"] if ENV["RENDER_EXTERNAL_HOSTNAME"].present?
  config.hosts << ENV["APP_HOST"] if ENV["APP_HOST"].present?
  config.hosts << /.*\.onrender\.com/
end
