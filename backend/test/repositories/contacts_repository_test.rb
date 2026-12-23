require "test_helper"

class ContactsRepositoryTest < ActiveSupport::TestCase
  test "stores sanitized contact fields with timestamps and status" do
    inquiry = ContactInquiry.new(
      full_name: "Alex Rivera",
      email: "alex@example.com",
      phone: "+91 98765 43210",
      subject: "Website enquiry",
      message: "I would like to discuss a project."
    )
    assert inquiry.valid?

    ContactsRepository.create_from!(inquiry)
    stored = MemoryMongodb.collection("contacts").documents.first

    assert_equal "alex@example.com", stored[:email]
    assert_equal "new", stored[:status]
    assert_equal "website_contact_form", stored[:source]
    assert stored[:created_at].present?
    assert stored[:updated_at].present?
  end
end
