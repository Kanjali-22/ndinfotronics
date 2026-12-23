allowed_origins = [ ENV["FRONTEND_ORIGIN"], ENV["FRONTEND_URL"] ]
  .compact
  .flat_map { |value| value.split(",") }
  .map(&:strip)
  .reject(&:empty?)
  .uniq

allowed_origins = [ "http://localhost:5173" ] if allowed_origins.empty?

Rails.application.config.middleware.insert_before 0, Rack::Cors do
  allow do
    origins(*allowed_origins)

    resource "/api/*",
      headers: :any,
      methods: %i[get post options head],
      max_age: 600
  end
end
