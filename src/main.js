import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import Default from './layout/wrapper/Admin/index.vue'
import Blank from './layout/wrapper/Blank/index.vue'
import Client from './layout/wrapper/Client/index.vue'
import Client2 from './layout/wrapper/Client/index2.vue'
import QuanAn from './layout/wrapper/QuanAn/index.vue'
import Shipper from './layout/wrapper/Shipper/index.vue'
import Toaster from "@meforma/vue-toaster";
import vue3GoogleLogin from 'vue3-google-login';
import echo from './plugins/echo';
import EchoGlobalPlugin from './plugins/echo-global';


const app = createApp(App)

app.use(router)
app.use(vue3GoogleLogin, {
  clientId: '1012941706621-9tesdjalhnmb22e2golne8so022hlgvt.apps.googleusercontent.com'
})
app.use(Toaster, {
  position: "top-right",
});
app.component("default-layout", Default);
app.component("blank-layout", Blank);
app.component("client-layout", Client);
app.component("client2-layout", Client2);
app.component("quan_an-layout", QuanAn);
app.component("shipper-layout", Shipper);

// Đưa Echo vào global để sử dụng trong components với this.$echo
app.config.globalProperties.$echo = echo;

// Hoặc có thể export để import trực tiếp
window.Echo = echo;

// Đăng ký global Echo listener plugin
app.use(EchoGlobalPlugin);

app.mount("#app")