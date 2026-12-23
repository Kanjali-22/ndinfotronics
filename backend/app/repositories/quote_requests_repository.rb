class QuoteRequestsRepository < BaseRepository
  def self.collection_name
    "quote_requests"
  end

  def self.ensure_indexes!
    super
    collection.indexes.create_one({ service: 1 })
  rescue Mongo::Error => error
    Rails.logger.error("[mongodb] #{error.class}")
    raise Mongodb::Client::ConnectionError, "MongoDB index setup failed."
  end

  def self.create_from!(inquiry)
    insert!(
      full_name: inquiry.full_name,
      company_name: inquiry.company_name,
      email: inquiry.email,
      phone: inquiry.phone,
      preferred_contact_method: inquiry.preferred_contact_method,
      service: inquiry.service,
      project_type: inquiry.project_type,
      budget: inquiry.budget,
      timeline: inquiry.timeline,
      description: inquiry.description,
      privacy_consent: inquiry.privacy_consent,
      source: "website_quote_form"
    )
  end
end
