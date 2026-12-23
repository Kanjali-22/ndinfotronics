module Api
  module V1
    class ContactsController < ApplicationController
      include FormSubmissionHandling

      def create
        inquiry = ContactInquiry.new(contact_params)
        return render_spam_rejection if inquiry.spam?
        return render_validation_errors(inquiry) unless inquiry.valid?

        stored = persist_inquiry { ContactsRepository.create_from!(inquiry) }
        return if performed?
        return render_storage_failure unless stored

        deliver_inquiry(ContactMailer.inquiry(inquiry))
        render_success("Your message has been submitted successfully.")
      end

      private

      def contact_params
        params.permit(:full_name, :email, :phone, :subject, :message, :website)
      end
    end
  end
end
