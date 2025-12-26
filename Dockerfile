FROM python:3.8

RUN rm /bin/sh && ln -s /bin/bash /bin/sh

RUN apt-get -y update
RUN apt-get install -y curl nano wget nginx git

RUN curl -fsSL https://deb.nodesource.com/setup_16.x | bash - && \
    apt-get install -y nodejs

RUN curl -sS https://dl.yarnpkg.com/debian/pubkey.gpg | apt-key add -
RUN echo "deb https://dl.yarnpkg.com/debian/ stable main" | tee /etc/apt/sources.list.d/yarn.list


RUN ln -s /bin/echo /bin/systemctl
RUN wget -qO - https://www.mongodb.org/static/pgp/server-4.4.asc | apt-key add -
RUN echo "deb http://repo.mongodb.org/apt/debian buster/mongodb-org/4.4 main" | tee /etc/apt/sources.list.d/mongodb-org-4.4.list
RUN apt-get -y update
RUN wget http://snapshot.debian.org/archive/debian/20220612T000000Z/pool/main/o/openssl/libssl1.1_1.1.1n-0+deb11u2_amd64.deb && \
    dpkg -i libssl1.1_1.1.1n-0+deb11u2_amd64.deb && \
    rm libssl1.1_1.1.1n-0+deb11u2_amd64.deb
RUN apt-get install -y mongodb-org

RUN apt-get install -y yarn

# RUN easy_install pip


ENV ENV_TYPE staging
ENV MONGO_HOST mongo
ENV MONGO_PORT 27017
##########

ENV PYTHONPATH=$PYTHONPATH:/src/

COPY src/requirements.txt .

RUN pip install -r requirements.txt
