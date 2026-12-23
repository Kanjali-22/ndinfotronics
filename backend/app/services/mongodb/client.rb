module Mongodb
  class Client
    class ConnectionError < StandardError; end

    DATABASE_NAME = "ndi_website"
    SERVER_SELECTION_TIMEOUT = 8

    class << self
      def reset!
        @client&.close
        @client = nil
        @indexes_ready = false
      end

      def database_name
        ENV.fetch("MONGODB_DATABASE", DATABASE_NAME).to_s.strip.presence || DATABASE_NAME
      end

      def configured?
        uri.present?
      end

      def ping
        command = database.command(ping: 1)
        command.successful?
      rescue Mongo::Error, ConnectionError
        false
      end

      def ping!
        raise ConnectionError, "MongoDB is not configured." unless configured?
        raise ConnectionError, "MongoDB ping failed." unless ping

        true
      end

      def collection(name)
        database[name]
      end

      def ensure_indexes!
        return if @indexes_ready

        ContactsRepository.ensure_indexes!
        QuoteRequestsRepository.ensure_indexes!
        @indexes_ready = true
      end

      private

      def uri
        ENV["MONGODB_URI"].to_s.strip.presence
      end

      def database
        client.database
      end

      def client
        raise ConnectionError, "MongoDB is not configured." unless configured?

        @client ||= Mongo::Client.new(
          uri,
          database: database_name,
          server_selection_timeout: SERVER_SELECTION_TIMEOUT,
          connect_timeout: SERVER_SELECTION_TIMEOUT,
          socket_timeout: SERVER_SELECTION_TIMEOUT
        )
      rescue Mongo::Error => error
        Rails.logger.error("[mongodb] #{error.class}")
        raise ConnectionError, "MongoDB connection failed."
      end
    end
  end
end
