<template>
    <div class="login-wrapper">
        <!-- Background với gradient và shapes trang trí -->
        <div class="login-bg">
            <div class="shape shape-1"></div>
            <div class="shape shape-2"></div>
            <div class="floating-icons">
                <i class="fa-solid fa-utensils"></i>
                <i class="fa-solid fa-pizza-slice"></i>
                <i class="fa-solid fa-burger"></i>
                <i class="fa-solid fa-coffee"></i>
            </div>
        </div>

        <div class="container">
            <div class="row justify-content-center align-items-center min-vh-100">
                <div class="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5">
                    <div class="login-card">
                        <!-- Header với logo -->
                        <div class="login-header">
                            <div class="logo-container">
                                <div class="logo-icon">
                                    <i class="fa-solid fa-bowl-food"></i>
                                </div>
                                <h2 class="brand-name">FoodZone</h2>
                            </div>
                            <h3 class="login-title">Đăng Nhập</h3>
                            <p class="login-subtitle">Chào mừng trở lại! Hãy đăng nhập để tiếp tục</p>
                        </div>

                        <!-- Form đăng nhập -->
                        <form @submit.prevent="Login" class="login-form">
                            <!-- Email field -->
                            <div class="form-group">
                                <label for="email" class="form-label">
                                    <i class="fa-solid fa-envelope me-2"></i>Email
                                </label>
                                <div class="input-wrapper">
                                    <input v-model="user.email" type="email" class="form-control modern-input"
                                        id="email" placeholder="example@email.com" required>
                                    <div class="input-focus-border"></div>
                                </div>
                            </div>

                            <!-- Password field -->
                            <div class="form-group">
                                <label for="password" class="form-label">
                                    <i class="fa-solid fa-lock me-2"></i>Mật khẩu
                                </label>
                                <div class="input-wrapper">
                                    <input v-model="user.password" :type="showPassword ? 'text' : 'password'"
                                        class="form-control modern-input" id="password"
                                        placeholder="Nhập mật khẩu của bạn" required>
                                    <button type="button" class="password-toggle" @click="showPassword = !showPassword">
                                        <i :class="showPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'"></i>
                                    </button>
                                    <div class="input-focus-border"></div>
                                </div>
                            </div>

                            <!-- Recaptcha -->
                            <div class="form-group">
                                <label class="form-label">
                                    <i class="fa-solid fa-shield-halved me-2"></i>Xác minh bảo mật
                                </label>
                                <div class="recaptcha-wrapper">
                                    <div class="g-recaptcha" data-sitekey="6LftzRorAAAAAFqAWCXc2BGMp7XM-RgWuryT0v7d">
                                    </div>
                                </div>
                            </div>

                            <!-- Submit button -->
                            <button type="submit" class="btn-login" :disabled="isLoading">
                                <span v-if="!isLoading" class="btn-content">
                                    <i class="fa-solid fa-sign-in-alt me-2"></i>
                                    Đăng Nhập
                                </span>
                                <span v-else class="btn-content">
                                    <i class="fa-solid fa-spinner fa-spin me-2"></i>
                                    Đang xử lý...
                                </span>
                            </button>

                            <!-- Links -->
                            <div class="login-links">
                                <a href="#" class="forgot-link">
                                    <i class="fa-solid fa-key me-1"></i>
                                    Quên mật khẩu?
                                </a>
                                <div class="divider">
                                    <span>hoặc</span>
                                </div>
                                <router-link to="/khach-hang/dang-ky" class="register-link">
                                    <i class="fa-solid fa-user-plus me-1"></i>
                                    Tạo tài khoản mới
                                </router-link>
                            </div>
                        </form>

                        <!-- Social login (optional) -->
                        <div class="social-login">
                            <p class="social-text">Hoặc đăng nhập với</p>
                            <div class="social-buttons">
                                <GoogleLogin :callback="callback" style="width: 100%;" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import axios from 'axios';
import { decodeCredential } from 'vue3-google-login'

export default {
    data() {
        return {
            user: {
                email: '',
                password: ''
            },
            showPassword: false,
            isLoading: false
        }
    },
    mounted() {
        this.loadRecaptcha();
    },
    methods: {
        loadRecaptcha() {
            const recaptchaScript = document.createElement('script');
            recaptchaScript.setAttribute('src', 'https://www.google.com/recaptcha/api.js');
            recaptchaScript.onerror = () => {
                this.$toast.error("Không thể tải Recaptcha. Vui lòng thử lại sau.");
            };
            document.head.appendChild(recaptchaScript);
        },
        Login() {
            var code = grecaptcha.getResponse();
            if (code.length === 0) {
                this.$toast.error("Vui lòng xác minh Recaptcha.");
                return;
            }
            this.user.code = code;
            axios
                .post("http://127.0.0.1:8000/api/khach-hang/dang-nhap", this.user)
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        localStorage.setItem('khach_hang_login', res.data.token);
                        this.$router.push('/');
                    } else {
                        this.$toast.error(res.data.message);
                    }
                })
                .catch((res) => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                })
        },
        callback(res) {
            var user = {
                "credential": res.credential
            }
            axios
                .post("http://127.0.0.1:8000/api/khach-hang/dang-nhap-google", user)
                .then((res) => {
                    if (res.data.status == 1) {
                        this.$toast.success(res.data.message);
                        localStorage.setItem("khach_hang_login", res.data.key);
                        this.$router.push('/')
                    }
                    else {
                        this.$toast.error(res.data.message);
                    }
                })
        },
        loginFB() {
        }
    }
}
</script>

<style scoped>
/* Login wrapper với full height */
.login-wrapper {
    min-height: 100vh;
    position: relative;
    overflow: hidden;
}

/* Background gradient và decorative shapes */
.login-bg {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
    z-index: -1;
}

.shape {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
}

.shape-1 {
    width: 300px;
    height: 300px;
    top: -150px;
    right: -150px;
    animation: float 6s ease-in-out infinite;
}

.shape-2 {
    width: 200px;
    height: 200px;
    bottom: -100px;
    left: -100px;
    animation: float 8s ease-in-out infinite reverse;
}

/* Floating food icons */
.floating-icons {
    position: absolute;
    width: 100%;
    height: 100%;
}

.floating-icons i {
    position: absolute;
    color: rgba(255, 255, 255, 0.1);
    font-size: 2rem;
    animation: floatIcon 10s linear infinite;
}

.floating-icons i:nth-child(1) {
    top: 20%;
    left: 10%;
    animation-delay: 0s;
}

.floating-icons i:nth-child(2) {
    top: 60%;
    right: 20%;
    animation-delay: 2s;
}

.floating-icons i:nth-child(3) {
    bottom: 30%;
    left: 15%;
    animation-delay: 4s;
}

.floating-icons i:nth-child(4) {
    top: 40%;
    right: 10%;
    animation-delay: 6s;
}

/* Login card với glassmorphism effect */
.login-card {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(20px);
    border-radius: 24px;
    padding: 2.5rem;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    transform: translateY(20px);
    opacity: 0;
    animation: slideUp 0.8s ease forwards;
}

/* Header styles */
.login-header {
    text-align: center;
    margin-bottom: 2rem;
}

.logo-container {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    margin-bottom: 1.5rem;
}

.logo-icon {
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #ff6b35, #f7931e);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.5rem;
}

.brand-name {
    font-size: 1.8rem;
    font-weight: 700;
    background: linear-gradient(135deg, #ff6b35, #f7931e);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin: 0;
}

.login-title {
    font-size: 1.5rem;
    font-weight: 600;
    color: #2d3748;
    margin-bottom: 0.5rem;
}

.login-subtitle {
    color: #718096;
    font-size: 0.95rem;
    margin: 0;
}

/* Form styles */
.login-form {
    margin-bottom: 1.5rem;
}

.form-group {
    margin-bottom: 1.5rem;
}

.form-label {
    display: block;
    font-weight: 500;
    color: #4a5568;
    margin-bottom: 0.5rem;
    font-size: 0.95rem;
}

.input-wrapper {
    position: relative;
}

.modern-input {
    width: 100%;
    padding: 12px 16px;
    border: 2px solid #e2e8f0;
    border-radius: 12px;
    font-size: 1rem;
    transition: all 0.3s ease;
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(10px);
}

.modern-input:focus {
    outline: none;
    border-color: #ff6b35;
    background: rgba(255, 255, 255, 0.95);
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(255, 107, 53, 0.15);
}

.input-focus-border {
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 0;
    height: 2px;
    background: linear-gradient(135deg, #ff6b35, #f7931e);
    transition: all 0.3s ease;
    transform: translateX(-50%);
}

.modern-input:focus+.input-focus-border {
    width: 100%;
}

.password-toggle {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    color: #718096;
    cursor: pointer;
    transition: color 0.3s ease;
}

.password-toggle:hover {
    color: #4a5568;
}

/* Recaptcha wrapper */
.recaptcha-wrapper {
    display: flex;
    justify-content: center;
    margin-top: 0.5rem;
}

/* Login button */
.btn-login {
    width: 100%;
    padding: 14px 24px;
    background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
    border: none;
    border-radius: 12px;
    color: white;
    font-weight: 600;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s ease;
    margin-bottom: 1.5rem;
    position: relative;
    overflow: hidden;
}

.btn-login::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s ease;
}

.btn-login:hover::before {
    left: 100%;
}

.btn-login:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(255, 107, 53, 0.3);
}

.btn-login:active {
    transform: translateY(0);
}

.btn-login:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
}

.btn-content {
    display: flex;
    align-items: center;
    justify-content: center;
}

/* Links styles */
.login-links {
    text-align: center;
}

.forgot-link,
.register-link {
    color: #ff6b35;
    text-decoration: none;
    font-weight: 500;
    transition: all 0.3s ease;
    display: inline-flex;
    align-items: center;
}

.forgot-link:hover,
.register-link:hover {
    color: #f7931e;
    transform: translateY(-1px);
}

.divider {
    margin: 1rem 0;
    position: relative;
}

.divider::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    height: 1px;
    background: #e2e8f0;
}

.divider span {
    background: rgba(255, 255, 255, 0.95);
    padding: 0 1rem;
    color: #718096;
    font-size: 0.9rem;
    position: relative;
}

/* Social login */
.social-login {
    text-align: center;
    margin-top: 1.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid #e2e8f0;
}

.social-text {
    color: #718096;
    font-size: 0.9rem;
    margin-bottom: 1rem;
}

.social-buttons {
    display: flex;
    gap: 1rem;
    justify-content: center;
}

.btn-social {
    flex: 1;
    max-width: 140px;
    padding: 10px 16px;
    border: 2px solid #e2e8f0;
    border-radius: 10px;
    background: white;
    color: #4a5568;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
}

.btn-google:hover {
    border-color: #ff6b35;
    color: #ff6b35;
    transform: translateY(-2px);
}

.btn-facebook:hover {
    border-color: #ff6b35;
    color: #ff6b35;
    transform: translateY(-2px);
}

/* Animations */
@keyframes slideUp {
    to {
        transform: translateY(0);
        opacity: 1;
    }
}

@keyframes float {

    0%,
    100% {
        transform: translateY(0px);
    }

    50% {
        transform: translateY(-20px);
    }
}

@keyframes floatIcon {
    0% {
        transform: translateY(100vh) rotate(0deg);
        opacity: 0;
    }

    10% {
        opacity: 1;
    }

    90% {
        opacity: 1;
    }

    100% {
        transform: translateY(-100px) rotate(360deg);
        opacity: 0;
    }
}

/* Responsive */
@media (max-width: 768px) {
    .login-card {
        padding: 1.5rem;
        margin: 1rem;
        border-radius: 16px;
    }

    .logo-icon {
        width: 40px;
        height: 40px;
        font-size: 1.2rem;
    }

    .brand-name {
        font-size: 1.5rem;
    }

    .login-title {
        font-size: 1.3rem;
    }

    .social-buttons {
        flex-direction: column;
        align-items: center;
    }

    .btn-social {
        max-width: 200px;
    }

    .shape-1,
    .shape-2 {
        display: none;
    }
}

@media (max-width: 480px) {
    .login-card {
        padding: 1rem;
    }

    .floating-icons {
        display: none;
    }
}
</style>
