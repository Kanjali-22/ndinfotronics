# MongoDB is configured from environment variables only.
# Never log MONGODB_URI or expose it to the frontend.
require "mongo"

Rails.application.config.filter_parameters += [ :mongodb_uri, :mongodb ]

if Rails.env.development?
  Rails.application.config.after_initialize do
    Mongodb::Client.ensure_indexes! if Mongodb::Client.configured? && Mongodb::Client.ping
  rescue Mongodb::Client::ConnectionError => error
    Rails.logger.error("[mongodb] #{error.class}")
  end
end
