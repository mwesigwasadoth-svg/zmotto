FROM php:8.2-cli

RUN apt-get update && apt-get install -y libpq-dev \
    && docker-php-ext-install pdo_pgsql pgsql \
    && mkdir -p /app/uploads && chmod 777 /app/uploads \
    && echo "upload_max_filesize = 25M" > /usr/local/etc/php/conf.d/uploads.ini \
    && echo "post_max_size = 30M" >> /usr/local/etc/php/conf.d/uploads.ini

WORKDIR /app
COPY . .

RUN mkdir -p /app/uploads && chmod 777 /app/uploads

EXPOSE 8000
CMD php -S 0.0.0.0:$PORT -t .
