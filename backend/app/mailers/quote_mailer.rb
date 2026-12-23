class QuoteMailer < ApplicationMailer
  def inquiry(inquiry)
    @inquiry = inquiry
    mail(
      to: FormDelivery.recipient,
      from: FormDelivery.from_address,
      reply_to: inquiry.email,
      subject: mail_subject("Project inquiry: #{inquiry.service} — #{inquiry.full_name}")
    )
  end

  private

  def mail_subject(value)
    value.to_s.gsub(/[\r\n]+/, " ").truncate(180)
  end
end
