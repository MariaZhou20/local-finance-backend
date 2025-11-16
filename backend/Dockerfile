FROM ghcr.io/avaval/microservices/finance/job-backend:builder
ENV NODE_ENV production

WORKDIR /usr/src/app

COPY ./package.json ./
COPY ./pnpm-lock.yaml ./

# Skip "prepare" script after install, which runs husky
RUN pnpm i --prod --ignore-scripts

COPY . .
RUN pnpm prisma generate

EXPOSE 4000
CMD pnpm start:prod
