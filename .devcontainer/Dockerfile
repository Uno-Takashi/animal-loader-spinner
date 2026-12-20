# Hyphenated tags (such as ubuntu-24.04) stopped being updated in 2025-10. Use the ubuntuXX.XX form.
FROM mcr.microsoft.com/devcontainers/base:ubuntu26.04

# When the Docker Desktop (WSL2) network is congested, the responses apt receives in bulk over HTTP
# pipelining get corrupted, and apt-get for the features and playwright (--with-deps) fails with
# "Hash Sum mismatch". This layer, which comes before the features, turns pipelining off (downloads
# just become sequential) and raises the number of retries on failure.
RUN printf '%s\n' \
      'Acquire::http::Pipeline-Depth "0";' \
      'Acquire::Retries "5";' \
    > /etc/apt/apt.conf.d/99-devcontainer-network
