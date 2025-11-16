FROM node:22-alpine3.20
ENV NODE_ENV production

WORKDIR /usr/src/app

COPY ./package.json ./
COPY ./pnpm-lock.yaml ./

ARG auth_token

RUN npm install -g pnpm
RUN pnpm config set @avista:registry https://np.avaval.com/
RUN pnpm config set //np.avaval.com/:_authToken=${auth_token}
RUN pnpm config set always-auth=true

# Skip "prepare" script after install, which runs husky
RUN pnpm i --prod --ignore-scripts

