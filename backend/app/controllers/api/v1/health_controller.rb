module Api
  module V1
    class HealthController < ApplicationController
      def show
        mongodb_ok = Mongodb::Client.configured? && Mongodb::Client.ping

        render json: {
          status: mongodb_ok ? "ok" : "error",
          service: "neuro-dynamic-infotronics-api",
          timestamp: Time.current.iso8601,
          mongodb: mongodb_ok ? "connected" : "unavailable"
        }, status: mongodb_ok ? :ok : :service_unavailable
      end
    end
  end
end
