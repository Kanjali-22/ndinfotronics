module Api
  module V1
    class QuotesController < ApplicationController
      include FormSubmissionHandling

      def create
        inquiry = QuoteInquiry.new(quote_params)
        return render_spam_rejection if inquiry.spam?
        return render_validation_errors(inquiry) unless inquiry.valid?

        stored = persist_inquiry { QuoteRequestsRepository.create_from!(inquiry) }
        return if performed?
        return render_storage_failure unless stored

        deliver_inquiry(QuoteMailer.inquiry(inquiry))
        render_success("Thank you for sharing your project details. Your inquiry has been submitted successfully.")
      end

      private

      def quote_params
        params.permit(
          :full_name,
          :company_name,
          :email,
          :phone,
          :preferred_contact_method,
          :service,
          :project_type,
          :budget,
          :timeline,
          :description,
          :privacy_consent,
          :website
        )
      end
    end
  end
end
