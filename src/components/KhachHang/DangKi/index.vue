<template>
    <div class="register-wrapper">
        <!-- Background với gradient và shapes trang trí -->
        <div class="register-bg">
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
            <div class="row justify-content-center align-items-center min-vh-100 py-4">
                <div class="col-12 col-sm-10 col-md-8 col-lg-7 col-xl-6">
                    <div class="register-card">
                        <!-- Header với logo -->
                        <div class="register-header">
                            <div class="logo-container">
                                <div class="logo-icon">
                                    <i class="fa-solid fa-bowl-food"></i>
                                </div>
                                <h2 class="brand-name">FoodZone</h2>
                            </div>
                            <h3 class="register-title">Đăng Ký Tài Khoản</h3>
                            <p class="register-subtitle">Tham gia ngay để thưởng thức những món ăn tuyệt vời!</p>
                        </div>

                        <!-- Form đăng ký -->
                        <form @submit.prevent="dangKi" class="register-form">
                            <!-- Full name field -->
                            <div class="form-group">
                                <label for="ho_va_ten" class="form-label">
                                    <i class="fa-solid fa-user me-2"></i>Họ và Tên
                                </label>
                                <div class="input-wrapper">
                                    <input 
                                        v-model="dang_ki.ho_va_ten" 
                                        type="text" 
                                        class="form-control modern-input" 
                                        id="ho_va_ten"
                                        placeholder="Nhập họ và tên của bạn"
                                        required
                                    >
                                    <div class="input-focus-border"></div>
                                </div>
                            </div>

                            <!-- Email field -->
                            <div class="form-group">
                                <label for="email" class="form-label">
                                    <i class="fa-solid fa-envelope me-2"></i>Email
                                </label>
                                <div class="input-wrapper">
                                    <input 
                                        v-model="dang_ki.email" 
                                        type="email" 
                                        class="form-control modern-input" 
                                        id="email"
                                        placeholder="example@email.com"
                                        required
                                    >
                                    <div class="input-focus-border"></div>
                                </div>
                            </div>

                            <!-- Phone field -->
                            <div class="form-group">
                                <label for="so_dien_thoai" class="form-label">
                                    <i class="fa-solid fa-phone me-2"></i>Số Điện Thoại
                                </label>
                                <div class="input-wrapper">
                                    <input 
                                        v-model="dang_ki.so_dien_thoai" 
                                        type="tel" 
                                        class="form-control modern-input" 
                                        id="so_dien_thoai"
                                        placeholder="0123456789"
                                        required
                                    >
                                    <div class="input-focus-border"></div>
                                </div>
                            </div>

                            <!-- Birth date field -->
                            <div class="form-group">
                                <label for="ngay_sinh" class="form-label">
                                    <i class="fa-solid fa-calendar-days me-2"></i>Ngày Sinh
                                </label>
                                <div class="input-wrapper">
                                    <input 
                                        v-model="dang_ki.ngay_sinh" 
                                        type="date" 
                                        class="form-control modern-input" 
                                        id="ngay_sinh"
                                        required
                                    >
                                    <div class="input-focus-border"></div>
                                </div>
                            </div>

                            <!-- Password field -->
                            <div class="form-group">
                                <label for="password" class="form-label">
                                    <i class="fa-solid fa-lock me-2"></i>Mật khẩu
                                </label>
                                <div class="input-wrapper">
                                    <input 
                                        v-model="dang_ki.password" 
                                        type="password" 
                                        class="form-control modern-input" 
                                        id="password"
                                        placeholder="Nhập mật khẩu"
                                        required
                                    >
                                    <div class="input-focus-border"></div>
                                </div>
                            </div>

                            <!-- Confirm password field -->
                            <div class="form-group">
                                <label for="re_password" class="form-label">
                                    <i class="fa-solid fa-lock-open me-2"></i>Xác nhận mật khẩu
                                </label>
                                <div class="input-wrapper">
                                    <input 
                                        v-model="dang_ki.re_password" 
                                        type="password" 
                                        class="form-control modern-input" 
                                        id="re_password"
                                        placeholder="Xác nhận mật khẩu"
                                        required
                                    >
                                    <div class="input-focus-border"></div>
                                </div>
                            </div>

                            <!-- Submit button -->
                            <button v-on:click="dangKi()" type="button" class="btn-register">
                                <i class="fa-solid fa-user-plus me-2"></i>
                                Đăng Ký
                            </button>

                            <!-- Login link -->
                            <div class="register-links">
                                <div class="divider">
                                    <span>Đã có tài khoản?</span>
                                </div>
                                <router-link to="/khach-hang/dang-nhap" class="login-link">
                                    <i class="fa-solid fa-sign-in-alt me-1"></i>
                                    Đăng nhập ngay
                                </router-link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
import axios from 'axios';

export default {
    data() {
        return {
            dang_ki: {
                'email': "",
                'so_dien_thoai': "",
                'ho_va_ten': "",
                'password': "",
                're_password': "",
                'ngay_sinh': "",
            }
        }
    },

    methods: {
        dangKi() {
            axios
                .post('http://127.0.0.1:8000/api/khach-hang/dang-ky', this.dang_ki)
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.dang_ki = {
                            'email': "",
                            'so_dien_thoai': "",
                            'ho_va_ten': "",
                            'password': "",
                            're_password': "",
                            'ngay_sinh': "",
                        }
                        this.$router.push('/khach-hang/dang-nhap');
                    } else {
                        this.$toast.error(res.data.message);
                    }
                })
                 .catch(res => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                });
        }
    },
}
</script>
<style>
/* Register wrapper với full height */
.register-wrapper {
    min-height: 100vh;
    position: relative;
    overflow: hidden;
}

/* Background gradient và decorative shapes */
.register-bg {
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

/* Register card với glassmorphism effect */
.register-card {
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
.register-header {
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

.register-title {
    font-size: 1.5rem;
    font-weight: 600;
    color: #2d3748;
    margin-bottom: 0.5rem;
}

.register-subtitle {
    color: #718096;
    font-size: 0.95rem;
    margin: 0;
}

/* Form styles */
.register-form {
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

.modern-input:focus + .input-focus-border {
    width: 100%;
}

/* Register button */
.btn-register {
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

.btn-register::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s ease;
}

.btn-register:hover::before {
    left: 100%;
}

.btn-register:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(255, 107, 53, 0.3);
}

.btn-register:active {
    transform: translateY(0);
}

/* Links styles */
.register-links {
    text-align: center;
}

.login-link {
    color: #ff6b35;
    text-decoration: none;
    font-weight: 500;
    transition: all 0.3s ease;
    display: inline-flex;
    align-items: center;
}

.login-link:hover {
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

/* Animations */
@keyframes slideUp {
    to {
        transform: translateY(0);
        opacity: 1;
    }
}

@keyframes float {
    0%, 100% {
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
    .register-card {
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
    
    .register-title {
        font-size: 1.3rem;
    }
    
    .shape-1, .shape-2 {
        display: none;
    }
}

@media (max-width: 480px) {
    .register-card {
        padding: 1rem;
    }
    
    .floating-icons {
        display: none;
    }
}
</style>