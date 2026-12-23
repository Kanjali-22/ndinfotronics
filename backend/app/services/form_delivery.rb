class FormDelivery
  class NotConfigured < StandardError; end

  def self.configured?
    recipient.present? && from_address.present? && transport_ready?
  end

  def self.recipient
    ENV["COMPANY_EMAIL"].to_s.strip.presence
  end

  def self.from_address
    ENV["MAIL_FROM"].to_s.strip.presence
  end

  def self.transport_ready?
    Rails.env.test? || ENV["SMTP_ADDRESS"].to_s.strip.present?
  end
end
