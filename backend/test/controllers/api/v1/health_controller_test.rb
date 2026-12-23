require "test_helper"

class Api::V1::HealthControllerTest < ActionDispatch::IntegrationTest
  test "returns ok status when MongoDB is connected" do
    get api_v1_health_url
    assert_response :success

    body = JSON.parse(response.body)
    assert_equal "ok", body["status"]
    assert_equal "neuro-dynamic-infotronics-api", body["service"]
    assert_equal "connected", body["mongodb"]
  end

  test "returns service unavailable when MongoDB ping fails" do
    MemoryMongodb.ping_ok = false
    get api_v1_health_url

    assert_response :service_unavailable
    body = JSON.parse(response.body)
    assert_equal "error", body["status"]
    assert_equal "unavailable", body["mongodb"]
  end
end
