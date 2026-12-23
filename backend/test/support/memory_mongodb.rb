require "mongo"

class MemoryMongoCollection
  attr_reader :documents, :created_indexes

  def initialize
    @documents = []
    @created_indexes = []
    @indexes = MemoryMongoIndexes.new(self)
  end

  def insert_one(document)
    raise Mongo::Error, "write failed" if MemoryMongodb.fail_writes

    stored = document.dup
    stored[:_id] ||= BSON::ObjectId.new
    @documents << stored
    MemoryMongoInsertResult.new(stored[:_id])
  end

  def find(filter = {})
    @documents.select do |document|
      filter.all? { |key, value| document[key] == value || document[key.to_s] == value }
    end
  end

  def indexes
    @indexes
  end
end

class MemoryMongoIndexes
  def initialize(collection)
    @collection = collection
  end

  def create_one(spec)
    @collection.created_indexes << spec
    spec.keys.first.to_s
  end
end

class MemoryMongoInsertResult
  attr_reader :inserted_id

  def initialize(inserted_id)
    @inserted_id = inserted_id
  end

  def successful?
    true
  end
end

module MemoryMongodb
  COLLECTIONS = {
    "contacts" => MemoryMongoCollection.new,
    "quote_requests" => MemoryMongoCollection.new
  }.freeze

  class << self
    attr_accessor :fail_writes, :ping_ok
  end

  self.fail_writes = false
  self.ping_ok = true

  def self.reset!
    self.fail_writes = false
    self.ping_ok = true
    COLLECTIONS.each_value do |collection|
      collection.documents.clear
      collection.created_indexes.clear
    end
  end

  def self.collection(name)
    COLLECTIONS.fetch(name.to_s)
  end
end
