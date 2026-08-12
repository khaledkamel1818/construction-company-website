FROM node:20 AS build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# تثبيت Chromium وملحقاته (مطلوب لعملية prerender)
RUN npx playwright install --with-deps chromium

# بناء التطبيق ثم تحويل كل الصفحات إلى HTML ثابت للـ SEO
RUN npm run build:prerender


FROM nginx:alpine

# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

WORKDIR /usr/share/nginx/html

RUN rm -rf ./*

COPY --from=build /app/dist .

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
