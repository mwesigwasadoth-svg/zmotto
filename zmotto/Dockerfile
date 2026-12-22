FROM php:8.2-cli

RUN apt-get update && apt-get install -y libpq-dev libcurl4-openssl-dev \
    && docker-php-ext-install pdo_pgsql pgsql curl

RUN mkdir -p /app/uploads && chmod 777 /app/uploads

RUN echo "upload_max_filesize = 25M" > /usr/local/etc/php/conf.d/uploads.ini \
    && echo "post_max_size = 30M" >> /usr/local/etc/php/conf.d/uploads.ini

WORKDIR /app
COPY . .

EXPOSE 8000
CMD php -S 0.0.0.0:$PORT -t .
