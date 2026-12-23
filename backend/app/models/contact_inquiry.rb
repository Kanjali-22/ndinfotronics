class ContactInquiry
  include ActiveModel::Model
  include ActiveModel::Attributes
  include ActiveModel::Validations::Callbacks

  EMAIL_FORMAT = URI::MailTo::EMAIL_REGEXP
  PHONE_FORMAT = /\A\+?[\d\s().-]{7,20}\z/

  attribute :full_name, :string
  attribute :email, :string
  attribute :phone, :string
  attribute :subject, :string
  attribute :message, :string
  attribute :website, :string

  before_validation :normalize_attributes

  validates :full_name, presence: { message: "Full name is required." }, length: { maximum: 120 }
  validates :email, presence: { message: "Email address is required." },
                    format: { with: EMAIL_FORMAT, message: "Enter a valid email address.", allow_blank: true },
                    length: { maximum: 254 }
  validates :subject, presence: { message: "Subject is required." }, length: { maximum: 200 }
  validates :message, presence: { message: "Message is required." }, length: { maximum: 5_000 }
  validate :phone_format

  def spam?
    website.present?
  end

  private

  def normalize_attributes
    self.full_name = sanitize_text(full_name)
    self.email = sanitize_text(email)&.downcase
    self.phone = sanitize_text(phone)
    self.subject = sanitize_text(subject)
    self.message = sanitize_multiline(message)
    self.website = sanitize_text(website)
  end

  def phone_format
    return if phone.blank?
    return if phone.match?(PHONE_FORMAT) && phone.gsub(/\D/, "").length.between?(7, 15)

    errors.add(:phone, "Enter a valid phone number.")
  end

  def sanitize_text(value)
    strip_tags(value)&.squish.presence
  end

  def sanitize_multiline(value)
    strip_tags(value)&.gsub(/\r\n?/, "\n")&.strip.presence
  end

  def strip_tags(value)
    return if value.nil?

    ActionController::Base.helpers.strip_tags(value.to_s)
  end
end
