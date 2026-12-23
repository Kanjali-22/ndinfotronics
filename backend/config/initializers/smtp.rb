smtp_address = ENV["SMTP_ADDRESS"].to_s.strip

if smtp_address.present?
  Rails.application.config.action_mailer.delivery_method = :smtp
  Rails.application.config.action_mailer.perform_deliveries = true
  Rails.application.config.action_mailer.raise_delivery_errors = true
  Rails.application.config.action_mailer.smtp_settings = {
    address: smtp_address,
    port: ENV.fetch("SMTP_PORT", "587").to_i,
    user_name: ENV["SMTP_USERNAME"].to_s.strip.presence,
    password: ENV["SMTP_PASSWORD"].to_s.strip.presence,
    domain: ENV["SMTP_DOMAIN"].to_s.strip.presence,
    authentication: ENV["SMTP_USERNAME"].to_s.strip.present? ? :plain : nil,
    enable_starttls_auto: true
  }.compact
end
