class ContactsRepository < BaseRepository
  def self.collection_name
    "contacts"
  end

  def self.create_from!(inquiry)
    insert!(
      full_name: inquiry.full_name,
      email: inquiry.email,
      phone: inquiry.phone,
      subject: inquiry.subject,
      message: inquiry.message,
      source: "website_contact_form"
    )
  end
end
