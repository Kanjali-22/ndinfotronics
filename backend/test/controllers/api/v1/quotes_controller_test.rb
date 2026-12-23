require "test_helper"

class Api::V1::QuotesControllerTest < ActionDispatch::IntegrationTest
  setup do
    @original_company_email = ENV["COMPANY_EMAIL"]
    @original_mail_from = ENV["MAIL_FROM"]
    ENV["COMPANY_EMAIL"] = "inbox@example.com"
    ENV["MAIL_FROM"] = "noreply@example.com"
    ActionMailer::Base.deliveries.clear
  end

  teardown do
    ENV["COMPANY_EMAIL"] = @original_company_email
    ENV["MAIL_FROM"] = @original_mail_from
    ActionMailer::Base.deliveries.clear
  end

  test "accepts a valid quote submission, stores it, and delivers email" do
    post api_v1_quote_url, params: valid_payload, as: :json

    assert_response :success
    body = JSON.parse(response.body)
    assert_equal true, body["success"]
    assert_equal "Thank you for sharing your project details. Your inquiry has been submitted successfully.", body["message"]
    assert_equal 1, ActionMailer::Base.deliveries.size

    stored = MemoryMongodb.collection("quote_requests").documents
    assert_equal 1, stored.size
    assert_equal "Alex Rivera", stored.first[:full_name]
    assert_equal "Web Development", stored.first[:service]
    assert_equal "new", stored.first[:status]
    assert_equal true, stored.first[:privacy_consent]
    assert stored.first[:created_at].present?
    assert stored.first[:updated_at].present?
    assert_nil stored.first[:website]
  end

  test "stores a valid quote submission even when email delivery is not configured" do
    ENV["COMPANY_EMAIL"] = ""

    post api_v1_quote_url, params: valid_payload, as: :json

    assert_response :success
    body = JSON.parse(response.body)
    assert_equal true, body["success"]
    assert_equal 1, MemoryMongodb.collection("quote_requests").documents.size
    assert_equal 0, ActionMailer::Base.deliveries.size
  end

  test "rejects missing required fields and missing consent" do
    post api_v1_quote_url, params: { email: "bad" }, as: :json

    assert_response :unprocessable_entity
    body = JSON.parse(response.body)
    assert_equal false, body["success"]
    assert body["errors"]["full_name"].present?
    assert body["errors"]["phone"].present?
    assert body["errors"]["service"].present?
    assert body["errors"]["privacy_consent"].present?
    assert_equal 0, ActionMailer::Base.deliveries.size
    assert_equal 0, MemoryMongodb.collection("quote_requests").documents.size
  end

  test "rejects an unsupported service value" do
    post api_v1_quote_url, params: valid_payload.merge(service: "Hacking"), as: :json

    assert_response :unprocessable_entity
    body = JSON.parse(response.body)
    assert_equal "Select a valid service.", body["errors"]["service"]
    assert_equal 0, MemoryMongodb.collection("quote_requests").documents.size
  end

  test "returns a storage error when MongoDB write fails" do
    MemoryMongodb.fail_writes = true
    post api_v1_quote_url, params: valid_payload, as: :json

    assert_response :service_unavailable
    body = JSON.parse(response.body)
    assert_equal false, body["success"]
    assert_match(/could not save/, body["error"])
    assert_equal 0, ActionMailer::Base.deliveries.size
  end

  private

  def valid_payload
    {
      full_name: "Alex Rivera",
      company_name: "Example Co",
      email: "alex@example.com",
      phone: "+91 98765 43210",
      preferred_contact_method: "Email",
      service: "Web Development",
      project_type: "New Project",
      budget: "Not Decided Yet",
      timeline: "Flexible",
      description: "We need a company website with a contact form.",
      privacy_consent: true
    }
  end
end
