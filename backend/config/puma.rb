threads_count = ENV.fetch("RAILS_MAX_THREADS", 3)
threads threads_count, threads_count

# Render injects PORT and requires the process to listen on 0.0.0.0.
bind "tcp://0.0.0.0:#{ENV.fetch('PORT', 3000)}"

# Keep Free instances in single mode unless WEB_CONCURRENCY is set explicitly.
workers ENV.fetch("WEB_CONCURRENCY", 0)

plugin :tmp_restart

pidfile ENV["PIDFILE"] if ENV["PIDFILE"]
