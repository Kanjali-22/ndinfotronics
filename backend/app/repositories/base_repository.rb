class BaseRepository
  class WriteError < StandardError; end

  def self.collection_name
    raise NotImplementedError
  end

  def self.collection
    Mongodb::Client.collection(collection_name)
  end

  def self.ensure_indexes!
    collection.indexes.create_one({ email: 1 })
    collection.indexes.create_one({ status: 1 })
    collection.indexes.create_one({ created_at: -1 })
  rescue Mongo::Error => error
    Rails.logger.error("[mongodb] #{error.class}")
    raise Mongodb::Client::ConnectionError, "MongoDB index setup failed."
  end

  def self.insert!(attributes)
    now = Time.current.utc
    document = attributes.merge(
      status: "new",
      created_at: now,
      updated_at: now
    )

    result = collection.insert_one(document)
    raise WriteError, "Insert was not acknowledged." unless result.successful?

    document.merge(_id: result.inserted_id)
  rescue Mongo::Error => error
    Rails.logger.error("[mongodb] #{error.class}")
    raise WriteError, "MongoDB write failed."
  end
end
