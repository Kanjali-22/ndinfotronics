require "test_helper"

class QuoteRequestsRepositoryTest < ActiveSupport::TestCase
  test "stores quote fields with timestamps and status" do
    inquiry = QuoteInquiry.new(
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
    )
    assert inquiry.valid?

    QuoteRequestsRepository.create_from!(inquiry)
    stored = MemoryMongodb.collection("quote_requests").documents.first

    assert_equal "Web Development", stored[:service]
    assert_equal "new", stored[:status]
    assert_equal "website_quote_form", stored[:source]
    assert stored[:created_at].present?
    assert stored[:updated_at].present?
  end
end
