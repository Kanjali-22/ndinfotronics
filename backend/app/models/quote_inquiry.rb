class QuoteInquiry
  include ActiveModel::Model
  include ActiveModel::Attributes
  include ActiveModel::Validations::Callbacks

  EMAIL_FORMAT = URI::MailTo::EMAIL_REGEXP
  PHONE_FORMAT = /\A\+?[\d\s().-]{7,20}\z/

  CONTACT_METHODS = [ "Email", "Phone Call", "WhatsApp" ].freeze
  SERVICES = [
    "Web Development",
    "Software Development",
    "E-commerce Development",
    "Mobile App Development",
    "WordPress Development",
    "AI & Automation",
    "Digital Marketing",
    "UI/UX Design",
    "Other"
  ].freeze
  PROJECT_TYPES = [
    "New Project",
    "Existing Project Improvement",
    "Website / Application Redesign",
    "Ongoing Development",
    "Other"
  ].freeze
  BUDGETS = [
    "Not Decided Yet",
    "Under ₹25,000",
    "₹25,000 – ₹50,000",
    "₹50,000 – ₹1,00,000",
    "₹1,00,000 – ₹3,00,000",
    "Above ₹3,00,000"
  ].freeze
  TIMELINES = [
    "As Soon As Possible",
    "Within 1 Month",
    "Within 2–3 Months",
    "Flexible"
  ].freeze

  attribute :full_name, :string
  attribute :company_name, :string
  attribute :email, :string
  attribute :phone, :string
  attribute :preferred_contact_method, :string
  attribute :service, :string
  attribute :project_type, :string
  attribute :budget, :string
  attribute :timeline, :string
  attribute :description, :string
  attribute :privacy_consent, :boolean
  attribute :website, :string

  before_validation :normalize_attributes

  validates :full_name, presence: { message: "Full name is required." }, length: { maximum: 120 }
  validates :company_name, length: { maximum: 160 }, allow_blank: true
  validates :email, presence: { message: "Email address is required." },
                    format: { with: EMAIL_FORMAT, message: "Enter a valid email address.", allow_blank: true },
                    length: { maximum: 254 }
  validates :phone, presence: { message: "Phone number is required." }
  validates :preferred_contact_method, presence: { message: "Preferred contact method is required." },
                                       inclusion: { in: CONTACT_METHODS, message: "Select a valid contact method.", allow_blank: true }
  validates :service, presence: { message: "Service required is required." },
                      inclusion: { in: SERVICES, message: "Select a valid service.", allow_blank: true }
  validates :project_type, presence: { message: "Project type is required." },
                           inclusion: { in: PROJECT_TYPES, message: "Select a valid project type.", allow_blank: true }
  validates :budget, inclusion: { in: BUDGETS, message: "Select a valid budget.", allow_blank: true }
  validates :timeline, inclusion: { in: TIMELINES, message: "Select a valid timeline.", allow_blank: true }
  validates :description, presence: { message: "Project description is required." }, length: { maximum: 8_000 }
  validate :phone_format
  validate :privacy_consent_accepted

  def spam?
    website.present?
  end

  private

  def normalize_attributes
    self.full_name = sanitize_text(full_name)
    self.company_name = sanitize_text(company_name)
    self.email = sanitize_text(email)&.downcase
    self.phone = sanitize_text(phone)
    self.preferred_contact_method = sanitize_text(preferred_contact_method)
    self.service = sanitize_text(service)
    self.project_type = sanitize_text(project_type)
    self.budget = sanitize_text(budget)
    self.timeline = sanitize_text(timeline)
    self.description = sanitize_multiline(description)
    self.website = sanitize_text(website)
    self.privacy_consent = ActiveModel::Type::Boolean.new.cast(privacy_consent)
  end

  def phone_format
    return if phone.blank?
    return if phone.match?(PHONE_FORMAT) && phone.gsub(/\D/, "").length.between?(7, 15)

    errors.add(:phone, "Enter a valid phone number.")
  end

  def privacy_consent_accepted
    return if privacy_consent == true

    errors.add(:privacy_consent, "Privacy consent is required.")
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
