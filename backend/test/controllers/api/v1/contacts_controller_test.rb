require "test_helper"

class Api::V1::ContactsControllerTest < ActionDispatch::IntegrationTest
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

  test "accepts a valid contact submission, stores it, and delivers email" do
    post api_v1_contact_url, params: valid_payload, as: :json

    assert_response :success
    body = JSON.parse(response.body)
    assert_equal true, body["success"]
    assert_equal 1, ActionMailer::Base.deliveries.size
    assert_equal [ "inbox@example.com" ], ActionMailer::Base.deliveries.last.to

    stored = MemoryMongodb.collection("contacts").documents
    assert_equal 1, stored.size
    assert_equal "Alex Rivera", stored.first[:full_name]
    assert_equal "alex@example.com", stored.first[:email]
    assert_equal "new", stored.first[:status]
    assert stored.first[:created_at].present?
    assert stored.first[:updated_at].present?
    assert_nil stored.first[:website]
  end

  test "stores a valid contact submission even when email delivery is not configured" do
    ENV["COMPANY_EMAIL"] = ""
    ENV["MAIL_FROM"] = ""

    post api_v1_contact_url, params: valid_payload, as: :json

    assert_response :success
    body = JSON.parse(response.body)
    assert_equal true, body["success"]
    assert_equal 1, MemoryMongodb.collection("contacts").documents.size
    assert_equal 0, ActionMailer::Base.deliveries.size
  end

  test "rejects missing required fields" do
    post api_v1_contact_url, params: { email: "not-an-email" }, as: :json

    assert_response :unprocessable_entity
    body = JSON.parse(response.body)
    assert_equal false, body["success"]
    assert body["errors"]["full_name"].present?
    assert body["errors"]["email"].present?
    assert body["errors"]["subject"].present?
    assert body["errors"]["message"].present?
    assert_equal 0, ActionMailer::Base.deliveries.size
    assert_equal 0, MemoryMongodb.collection("contacts").documents.size
  end

  test "rejects an invalid phone number when provided" do
    post api_v1_contact_url, params: valid_payload.merge(phone: "abc"), as: :json

    assert_response :unprocessable_entity
    body = JSON.parse(response.body)
    assert_equal "Enter a valid phone number.", body["errors"]["phone"]
    assert_equal 0, MemoryMongodb.collection("contacts").documents.size
  end

  test "returns a storage error when MongoDB write fails" do
    MemoryMongodb.fail_writes = true
    post api_v1_contact_url, params: valid_payload, as: :json

    assert_response :service_unavailable
    body = JSON.parse(response.body)
    assert_equal false, body["success"]
    assert_match(/could not save/, body["error"])
    assert_equal 0, ActionMailer::Base.deliveries.size
  end

  test "rejects honeypot submissions" do
    post api_v1_contact_url, params: valid_payload.merge(website: "https://spam.example"), as: :json

    assert_response :unprocessable_entity
    assert_equal 0, ActionMailer::Base.deliveries.size
    assert_equal 0, MemoryMongodb.collection("contacts").documents.size
  end

  test "rejects malformed json" do
    post api_v1_contact_url, params: "{", headers: { "CONTENT_TYPE" => "application/json" }

    assert_response :bad_request
    body = JSON.parse(response.body)
    assert_equal false, body["success"]
  end

  test "ignores unexpected parameters" do
    post api_v1_contact_url, params: valid_payload.merge(admin: true, role: "owner"), as: :json

    assert_response :success
    stored = MemoryMongodb.collection("contacts").documents.first
    assert_nil stored[:admin]
    assert_nil stored[:role]
    assert_equal 1, ActionMailer::Base.deliveries.size
  end

  private

  def valid_payload
    {
      full_name: "Alex Rivera",
      email: "alex@example.com",
      phone: "+91 98765 43210",
      subject: "Website enquiry",
      message: "I would like to discuss a project."
    }
  end
end
