Rails.application.routes.draw do
  namespace :api do
    namespace :v1 do
      get "health", to: "health#show"
      post "contact", to: "contacts#create"
      post "quote", to: "quotes#create"
    end
  end
end
