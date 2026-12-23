ENV["RAILS_ENV"] ||= "test"
require_relative "../config/environment"
require "rails/test_help"
require_relative "support/memory_mongodb"

Mongodb::Client.singleton_class.class_eval do
  def collection(name)
    MemoryMongodb.collection(name)
  end

  def ping
    MemoryMongodb.ping_ok
  end

  def configured?
    true
  end

  def ensure_indexes!
    ContactsRepository.ensure_indexes!
    QuoteRequestsRepository.ensure_indexes!
  end
end

module ActiveSupport
  class TestCase
    parallelize(workers: 1)

    setup do
      MemoryMongodb.reset!
    end
  end
end
