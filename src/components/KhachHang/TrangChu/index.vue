<template>
    <div class="homepage-wrapper">

        <!-- Hero Section với Carousel -->
        <section class="hero-section">
            <div id="heroCarousel" class="carousel slide" data-bs-ride="carousel" data-bs-interval="3000">
                <ol class="carousel-indicators">
                    <li data-bs-target="#heroCarousel" data-bs-slide-to="0" class="active"></li>
                    <li data-bs-target="#heroCarousel" data-bs-slide-to="1"></li>
                    <li data-bs-target="#heroCarousel" data-bs-slide-to="2"></li>
                </ol>

                <div class="carousel-inner">
                    <!-- Slide 1 -->
                    <div class="carousel-item active">
                        <div class="hero-bg hero-bg-1"></div>
                        <div class="hero-content-wrapper">
                            <div class="row align-items-center min-vh-100 g-0">
                                <div class="col-lg-6">
                                    <div class="hero-content slide-text">
                                        <div class="hero-badge">
                                            <i class="fa-solid fa-fire me-2"></i>
                                            Mới ra mắt
                                        </div>
                                        <h1 class="hero-title">
                                            Món ngon đến tay bạn
                                            <span class="text-white">chỉ trong vài phút!</span>
                                        </h1>
                                        <p class="hero-description">
                                            FoodZone cam kết giao đồ ăn nóng hổi, tươi ngon, đúng giờ đến tận cửa nhà
                                            bạn.
                                            Thỏa mãn cơn đói bất kỳ lúc nào, ở bất kỳ đâu!
                                        </p>
                                        <div class="hero-actions">
                                            <button class="btn-primary-custom me-3">
                                                <i class="fa-solid fa-utensils me-2"></i>
                                                Đặt món ngay
                                            </button>
                                            <button class="btn-outline-custom">
                                                <i class="fa-solid fa-play me-2"></i>
                                                Xem video
                                            </button>
                                        </div>
                                        <div class="hero-stats">
                                            <div class="stat-item">
                                                <strong>50K+</strong>
                                                <span>Khách hàng</span>
                                            </div>
                                            <div class="stat-item">
                                                <strong>200+</strong>
                                                <span>Nhà hàng</span>
                                            </div>
                                            <div class="stat-item">
                                                <strong>15 phút</strong>
                                                <span>Giao hàng</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-lg-6">
                                    <div class="hero-image slide-image">
                                        <div class="image-decoration">
                                            <div class="floating-element floating-element-1">
                                                <i class="fa-solid fa-pizza-slice"></i>
                                            </div>
                                            <div class="floating-element floating-element-2">
                                                <i class="fa-solid fa-hamburger"></i>
                                            </div>
                                            <div class="floating-element floating-element-3">
                                                <i class="fa-solid fa-coffee"></i>
                                            </div>
                                        </div>
                                        <img src="https://png.pngtree.com/png-clipart/20241112/original/pngtree-food-delivery-by-scooters-free-download-png-image_16940462.png"
                                            class="img-fluid hero-main-image" alt="Food Delivery" loading="eager">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Slide 2 -->
                    <div class="carousel-item">
                        <div class="hero-bg hero-bg-2"></div>
                        <div class="hero-content-wrapper">
                            <div class="row align-items-center min-vh-100 g-0">
                                <div class="col-lg-6">
                                    <div class="hero-content slide-text">
                                        <div class="hero-badge special">
                                            <i class="fa-solid fa-percent me-2"></i>
                                            Ưu đãi đặc biệt
                                        </div>
                                        <h1 class="hero-title">
                                            Giảm đến <span class="text-gradient">50%</span>
                                            cho lần đặt đầu tiên!
                                        </h1>
                                        <p class="hero-description">
                                            Hàng ngàn món ăn ngon đang chờ bạn khám phá!
                                            Nhanh tay đặt ngay để không bỏ lỡ ưu đãi hấp dẫn này.
                                        </p>
                                        <div class="hero-actions">
                                            <button class="btn-primary-custom me-3">
                                                <i class="fa-solid fa-shopping-cart me-2"></i>
                                                Đặt hàng ngay
                                            </button>
                                            <button class="btn-outline-custom">
                                                <i class="fa-solid fa-gift me-2"></i>
                                                Xem ưu đãi
                                            </button>
                                        </div>
                                        <div class="discount-timer">
                                            <div class="timer-item">
                                                <span class="time">12</span>
                                                <span class="label">Giờ</span>
                                            </div>
                                            <div class="timer-item">
                                                <span class="time">30</span>
                                                <span class="label">Phút</span>
                                            </div>
                                            <div class="timer-item">
                                                <span class="time">45</span>
                                                <span class="label">Giây</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-lg-6">
                                    <div class="hero-image slide-image">
                                        <img src="https://alltop.vn/backend/media/images/posts/695/Dominos_Pizza-196049.jpg"
                                            class="img-fluid hero-main-image" alt="Special Offer" loading="lazy">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Slide 3 -->
                    <div class="carousel-item">
                        <div class="hero-bg hero-bg-3"></div>
                        <div class="hero-content-wrapper">
                            <div class="row align-items-center min-vh-100 g-0">
                                <div class="col-lg-6">
                                    <div class="hero-content slide-text">
                                        <div class="hero-badge">
                                            <i class="fa-solid fa-globe me-2"></i>
                                            Đa dạng
                                        </div>
                                        <h1 class="hero-title">
                                            Khám phá <span class="text-gradient">thế giới ẩm thực</span>
                                            ngay tại nhà!
                                        </h1>
                                        <p class="hero-description">
                                            Hàng ngàn món ăn từ Việt Nam, Âu, Á, Fusion đang sẵn sàng phục vụ bạn.
                                            Chỉ cần vài cú nhấp chuột, tất cả ẩm thực sẽ đến ngay trước cửa nhà!
                                        </p>
                                        <div class="hero-actions">
                                            <button class="btn-primary-custom me-3">
                                                <i class="fa-solid fa-compass me-2"></i>
                                                Khám phá ngay
                                            </button>
                                            <button class="btn-outline-custom">
                                                <i class="fa-solid fa-map me-2"></i>
                                                Tìm món ăn
                                            </button>
                                        </div>
                                        <div class="cuisine-tags">
                                            <span class="cuisine-tag">🍜 Việt Nam</span>
                                            <span class="cuisine-tag">🍕 Ý</span>
                                            <span class="cuisine-tag">🍱 Nhật Bản</span>
                                            <span class="cuisine-tag">🥘 Thái Lan</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-lg-6">
                                    <div class="hero-image slide-image">
                                        <img src="https://vj-prod-website-cms.s3.ap-southeast-1.amazonaws.com/shutterstock371955106huge-1675245432977.jpg"
                                            class="img-fluid hero-main-image" alt="World Cuisine" loading="lazy">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Carousel Controls -->
                <a class="carousel-control-prev" href="#heroCarousel" role="button" data-bs-slide="prev">
                    <div class="custom-carousel-btn prev-btn">
                        <i class="fa-solid fa-chevron-left"></i>
                    </div>
                    <span class="visually-hidden">Previous</span>
                </a>
                <a class="carousel-control-next" href="#heroCarousel" role="button" data-bs-slide="next">
                    <div class="custom-carousel-btn next-btn">
                        <i class="fa-solid fa-chevron-right"></i>
                    </div>
                    <span class="visually-hidden">Next</span>
                </a>
            </div>
        </section>

        <!-- Features Section -->
        <section class="features-section py-5">
            <div class="w-100">
                <div class="row">
                    <div class="col-12 text-center mb-5">
                        <div class="section-header">
                            <span class="section-subtitle">Tại sao chọn chúng tôi?</span>
                            <h2 class="section-title">ĐẶT ĐỒ ĂN DỄ DÀNG TIỆN LỢI</h2>
                            <div class="section-divider"></div>
                        </div>
                    </div>
                </div>
                <div class="row g-4">
                    <!-- Feature Cards -->
                    <div class="col-lg-2 col-md-4 col-sm-6">
                        <div class="feature-card" data-aos="fade-up" data-aos-delay="100">
                            <div class="feature-icon">
                                <img src="https://hattimayukle.com/wp-content/uploads/2020/05/post-thumb-dat-do-an.jpg"
                                    alt="Fast Order" class="feature-img" />
                            </div>
                            <h5 class="feature-title">Đặt Món Nhanh</h5>
                            <p class="feature-desc">Nhận đồ ăn chỉ trong 30 phút</p>
                        </div>
                    </div>

                    <div class="col-lg-2 col-md-4 col-sm-6">
                        <div class="feature-card" data-aos="fade-up" data-aos-delay="200">
                            <div class="feature-icon">
                                <img src="https://kamereo.vn/blog/wp-content/uploads/2019/05/freepik_featured_delivery.jpg"
                                    alt="Delivery" class="feature-img" />
                            </div>
                            <h5 class="feature-title">Giao Tận Nơi</h5>
                            <p class="feature-desc">Giao đến bất cứ đâu</p>
                        </div>
                    </div>

                    <div class="col-lg-2 col-md-4 col-sm-6">
                        <div class="feature-card" data-aos="fade-up" data-aos-delay="300">
                            <div class="feature-icon">
                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9H5dbXlZ5W7DFkFi3f4aedpIkbEOPmLTH6w&s"
                                    alt="Diverse Cuisine" class="feature-img" />
                            </div>
                            <h5 class="feature-title">Ẩm Thực Đa Dạng</h5>
                            <p class="feature-desc">Từ món Việt đến quốc tế</p>
                        </div>
                    </div>

                    <div class="col-lg-2 col-md-4 col-sm-6">
                        <div class="feature-card" data-aos="fade-up" data-aos-delay="400">
                            <div class="feature-icon">
                                <img src="https://www.gosell.vn/blog/wp-content/uploads/2023/03/combo-01.jpg"
                                    alt="Combo" class="feature-img" />
                            </div>
                            <h5 class="feature-title">Combo Tiết Kiệm</h5>
                            <p class="feature-desc">Ưu đãi lớn mỗi ngày</p>
                        </div>
                    </div>

                    <div class="col-lg-2 col-md-4 col-sm-6">
                        <div class="feature-card" data-aos="fade-up" data-aos-delay="500">
                            <div class="feature-icon">
                                <img src="https://img.lovepik.com/photo/50088/5320.jpg_wh860.jpg" alt="Healthy Food"
                                    class="feature-img" />
                            </div>
                            <h5 class="feature-title">Đồ Ăn Lành Mạnh</h5>
                            <p class="feature-desc">Dinh dưỡng cho cả gia đình</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!-- Sale Restaurants Section -->
        <section class="sale-restaurants-section py-5">
            <div class="container-fluid">
                <!-- Header -->
                <div class="row">
                    <div class="col-12 text-center mb-5">
                        <div class="section-header">
                            <span class="section-subtitle">🔥 Ưu đãi hấp dẫn</span>
                            <h2 class="section-title">QUÁN ĂN ĐANG SALE HOT NHẤT</h2>
                            <div class="section-divider"></div>
                            <p class="section-description">{{ list_quan_an_sale?.length || 0 }} quán ăn đang có ưu đãi
                                đặc biệt!</p>
                        </div>
                    </div>
                </div>

                <!-- Sale Banner -->
                <div class="row mb-5">
                    <div class="col-12">
                        <div class="sale-banner">
                            <div class="row align-items-center">
                                <div class="col-lg-8">
                                    <div class="sale-info">
                                        <div class="sale-badge">
                                            <i class="fa-solid fa-fire me-2"></i>FLASH SALE
                                        </div>
                                        <h3 class="sale-title">Giảm đến 50% - Chỉ hôm nay!</h3>
                                        <p class="sale-desc">{{ list_quan_an_sale?.length || 0 }} quán ăn tham gia
                                            chương trình ưu đãi đặc biệt</p>
                                    </div>
                                </div>
                                <div class="col-lg-4">
                                    <div class="sale-countdown">
                                        <div class="countdown-item">
                                            <span class="countdown-number">{{ countdown.hours.toString().padStart(2,
                                                '0') }}</span>
                                            <span class="countdown-label">Giờ</span>
                                        </div>
                                        <div class="countdown-item">
                                            <span class="countdown-number">{{ countdown.minutes.toString().padStart(2,
                                                '0') }}</span>
                                            <span class="countdown-label">Phút</span>
                                        </div>
                                        <div class="countdown-item">
                                            <span class="countdown-number">{{ countdown.seconds.toString().padStart(2,
                                                '0') }}</span>
                                            <span class="countdown-label">Giây</span>
                                        </div>
                                    </div>

                                    <!-- Thêm text thông báo -->
                                    <div class="text-center mt-3">
                                        <small class="text-white opacity-75">
                                            ⏰ Sale kết thúc sau: {{ countdown.hours }}h {{ countdown.minutes }}m {{
                                                countdown.seconds }}s
                                        </small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Restaurants Grid -->
                <div class="row g-4">
                    <div v-for="(value, index) in displayedSaleRestaurants" :key="index"
                        class="col-xl-3 col-lg-4 col-md-6 col-sm-12">

                        <div class="sale-restaurant-card h-100">
                            <router-link :to="'/khach-hang/quan-an/' + value.id" class="text-decoration-none">

                                <!-- Restaurant Image -->
                                <div class="sale-restaurant-image position-relative">
                                    <img :src="value.hinh_anh || 'https://via.placeholder.com/300x200?text=No+Image'"
                                        class="img-fluid w-100" :alt="value.ten_quan_an" style="height: 200px; ">

                                    <!-- Sale Overlay -->
                                    <div class="sale-overlay">
                                        <div class="sale-percent">
                                            <span class="percent-text">-{{ value.phan_tram_giam || '20' }}%</span>
                                        </div>
                                    </div>

                                    <!-- Sale Ribbon -->
                                    <div class="sale-ribbon">
                                        <span>HOT SALE</span>
                                    </div>
                                </div>

                                <!-- Restaurant Info -->
                                <div class="sale-restaurant-info p-3">
                                    <!-- Restaurant Name -->
                                    <h5 class="sale-restaurant-name text-dark fw-bold mb-2">
                                        {{ value.ten_quan_an || 'Tên quán ăn' }}
                                    </h5>

                                    <!-- Address -->
                                    <p class="sale-restaurant-address text-muted mb-3">
                                        <i class="fa-solid fa-location-dot me-2 text-danger"></i>
                                        {{ value.dia_chi || 'Địa chỉ quán ăn' }}
                                    </p>


                                    <!-- Price & Delivery -->
                                    <div class="sale-details mb-3">
                                        <div class="sale-price mb-2">
                                            <span class="original-min-order me-2">{{ value.gia_ban || '50.000đ'
                                            }}</span>
                                            <span class="sale-min-order">{{ value.gia_khuyen_mai || '30.000đ' }}</span>
                                        </div>
                                        <div class="delivery-info d-flex justify-content-between">
                                            <span class="delivery-fee">{{ value.phi_ship || 'Miễn phí ship' }}</span>
                                        </div>
                                    </div>

                                    <!-- Order Button -->
                                    <div class="sale-cta">
                                        <button class="btn-order-now w-100">
                                            <i class="fa-solid fa-shopping-cart me-2"></i>
                                            Đặt ngay
                                        </button>
                                    </div>
                                </div>
                            </router-link>
                        </div>
                    </div>
                </div>

                <!-- No Data Message -->
                <div v-if="!list_quan_an_sale || list_quan_an_sale.length === 0" class="row">
                    <div class="col-12 text-center py-5">
                        <div class="no-data-message">
                            <i class="fa-solid fa-store-slash text-muted mb-3" style="font-size: 4rem;"></i>
                            <h4 class="text-muted">Hiện tại chưa có quán ăn nào đang sale</h4>
                            <p class="text-muted">Hãy quay lại sau để không bỏ lỡ các ưu đãi hấp dẫn!</p>
                        </div>
                    </div>
                </div>

                <!-- Load More Button -->
                <div v-if="list_quan_an_sale && list_quan_an_sale.length > saleRestaurantsLimit" class="row">
                    <div class="col-12 text-center mt-5">
                        <button @click="loadMoreSaleRestaurants" class="btn-load-more sale-load-more">
                            <i class="fa-solid fa-fire me-2"></i>
                            Xem Thêm Quán Sale ({{ list_quan_an_sale.length - saleRestaurantsLimit }} quán còn lại)
                        </button>
                    </div>
                </div>
            </div>
        </section>
        <!-- Food Menu Section -->
        <section class="menu-section py-5 bg-light">
            <div class="w-100 px-4">
                <div class="card modern-card">
                    <div class="card-header border-0 bg-transparent pb-0">
                        <div class="text-center mb-4">
                            <div class="section-icon mx-auto mb-3">
                                <i class="fa-solid fa-bowl-food"></i>
                            </div>
                            <h3 class="mb-2 text-gradient">Danh Mục Các Món Ăn</h3>
                            <p class="mb-0 text-muted">Khám phá hàng ngàn món ăn ngon từ các nhà hàng uy tín</p>
                        </div>

                        <!-- Category Pills -->
                        <div class="category-filter-section mb-4">
                            <div class="d-flex align-items-center justify-content-between mb-3">
                                <h6 class="filter-title mb-0">
                                    <i class="fa-solid fa-filter me-2"></i>Lọc theo danh mục
                                </h6>
                                <button @click="resetFilter" class="btn-reset-filter">
                                    <i class="fa-solid fa-rotate-right me-1"></i>Đặt lại
                                </button>
                            </div>
                            <div class="category-pills-wrapper">
                                <button class="category-pill" :class="{ active: selectedCategory === null }"
                                    @click="selectedCategory = null; loadMonAnByCategory()">
                                    <i class="fa-solid fa-fire me-2"></i>Tất cả
                                </button>
                                <button v-for="(v, k) in phanLoai" :key="k" class="category-pill"
                                    :class="{ active: selectedCategory === v.id }"
                                    @click="selectedCategory = v.id; chonDanhMuc(v.id)">
                                    <i :class="getCategoryIcon(v.ten_danh_muc)" class="me-2"></i>{{ v.ten_danh_muc }}
                                </button>
                            </div>
                        </div>

                        <!-- Price Range Pills -->
                        <div class="price-filter-section">
                            <h6 class="filter-title mb-3">
                                <i class="fa-solid fa-dollar-sign me-2"></i>Lọc theo giá
                            </h6>
                            <div class="price-pills-wrapper">
                                <button class="price-pill" :class="{ active: selectedPriceRange === 'all' }"
                                    @click="selectedPriceRange = 'all'; resetPriceFilter()">
                                    Tất cả
                                </button>
                                <button class="price-pill" :class="{ active: selectedPriceRange === 'under50' }"
                                    @click="selectedPriceRange = 'under50'; filterByPrice('under50')">
                                    <i class="fa-solid fa-tag me-1"></i>Dưới 50K
                                </button>
                                <button class="price-pill" :class="{ active: selectedPriceRange === '50to100' }"
                                    @click="selectedPriceRange = '50to100'; filterByPrice('50to100')">
                                    <i class="fa-solid fa-tag me-1"></i>50K - 100K
                                </button>
                                <button class="price-pill" :class="{ active: selectedPriceRange === '100to200' }"
                                    @click="selectedPriceRange = '100to200'; filterByPrice('100to200')">
                                    <i class="fa-solid fa-tag me-1"></i>100K - 200K
                                </button>
                                <button class="price-pill" :class="{ active: selectedPriceRange === '200to300' }"
                                    @click="selectedPriceRange = '200to300'; filterByPrice('200to300')">
                                    <i class="fa-solid fa-tag me-1"></i>200K - 300K
                                </button>
                                <button class="price-pill" :class="{ active: selectedPriceRange === 'above300' }"
                                    @click="selectedPriceRange = 'above300'; filterByPrice('above300')">
                                    <i class="fa-solid fa-tag me-1"></i>Trên 300K
                                </button>
                            </div>
                        </div>
                    </div>
                    <div class="card-body">
                        <div class="row g-4">
                            <template v-for="(v, k) in displayedFoodItems" :key="k">
                                <div class="col-6 col-sm-4 col-md-3 col-lg-2">
                                    <div class="food-card">
                                        <div class="food-image">
                                            <router-link :to="'/khach-hang/quan-an/' + v.id_quan_an">
                                                <img :src="v.hinh_anh" class="img-fluid" :alt="v.ten_mon_an"
                                                    loading="lazy" />
                                            </router-link>
                                            <div class="food-overlay">
                                                <button class="btn-add-to-cart"
                                                    @click.stop="$router.push('/khach-hang/quan-an/' + v.id_quan_an)">
                                                    <i class="fa-solid fa-plus"></i>
                                                </button>
                                            </div>
                                        </div>
                                        <router-link :to="'/khach-hang/quan-an/' + v.id_quan_an" class="food-link">
                                            <div class="food-info">
                                                <h6 class="food-name">{{ v.ten_mon_an }}</h6>
                                                <p class="restaurant-name">{{ v.ten_quan_an }}</p>
                                                <div class="price-section">
                                                    <span class="old-price">{{ v.gia_ban }}đ</span>
                                                    <span class="new-price">{{ v.gia_khuyen_mai }}đ</span>
                                                </div>
                                                <div class="discount-badge">
                                                    <i class="fa-solid fa-tag me-1"></i>-30%
                                                </div>
                                            </div>
                                        </router-link>
                                    </div>
                                </div>
                            </template>
                        </div>
                        <div v-if="monAnData && monAnData.length > foodItemsLimit" class="text-center mt-5">
                            <button @click="loadMoreFoodItems" class="btn-load-more">
                                <i class="fa-solid fa-plus me-2"></i>Xem Thêm Món Ăn ({{ monAnData.length -
                                foodItemsLimit }} món còn lại)
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Popular Restaurants Section -->
        <section class="restaurants-section py-5">
            <div class="w-100 px-4">
                <div class="row">
                    <div class="col-12 text-center mb-5">
                        <div class="section-header">
                            <span class="section-subtitle">Lựa chọn hàng đầu</span>
                            <h2 class="section-title">QUÁN ĂN ĐƯỢC YÊU THÍCH NHẤT</h2>
                            <div class="section-divider"></div>
                        </div>
                    </div>
                </div>
                <div class="row g-4">
                    <template v-for="(v, k) in displayedRestaurants" :key="k">
                        <div class="col-xl-4 col-lg-6 col-md-6">
                            <div class="restaurant-card">
                                <router-link :to="'/khach-hang/quan-an/' + v.id" class="restaurant-link">
                                    <div class="restaurant-image">
                                        <img :src="v.hinh_anh" class="img-fluid" alt="Restaurant" loading="lazy">
                                        <div class="restaurant-overlay">
                                            <div class="rating-badge">
                                                <i class="fa-solid fa-star"></i>
                                                <span>4.8</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="restaurant-info">
                                        <h5 class="restaurant-name">{{ v.ten_quan_an }}</h5>
                                        <p class="restaurant-address">
                                            <i class="fa-solid fa-location-dot me-2"></i>{{ v.dia_chi }}
                                        </p>
                                        <div class="restaurant-details">
                                            <div class="detail-item">
                                                <i class="fa-solid fa-clock me-1"></i>
                                                <span>30-45 phút</span>
                                            </div>
                                            <div class="detail-item">
                                                <i class="fa-solid fa-motorcycle me-1"></i>
                                                <span>Miễn phí ship</span>
                                            </div>
                                        </div>
                                        <div class="restaurant-meta">
                                            <span class="min-order">Tối thiểu {{ v.toi_thieu }}</span>
                                            <span class="discount-text">{{ v.giam_gia }}</span>
                                        </div>
                                    </div>
                                </router-link>
                            </div>
                        </div>
                    </template>
                </div>
                <div v-if="quanAn && quanAn.length > restaurantsLimit" class="text-center mt-5">
                    <button @click="loadMoreRestaurants" class="btn-load-more">
                        <i class="fa-solid fa-store me-2"></i>Xem Thêm Quán Ăn ({{ quanAn.length - restaurantsLimit }}
                        quán còn
                        lại)
                    </button>
                </div>
            </div>
        </section>

        <!-- Voucher Section -->
        <!-- <section class="voucher-section py-5 bg-light">
            <div class="w-100 px-4">
                <div class="card modern-card">
                    <div class="card-header border-0 bg-transparent">
                        <div class="text-center">
                            <div class="section-icon mx-auto mb-3">
                                <i class="fa-solid fa-gift"></i>
                            </div>
                            <h3 class="text-gradient">VOUCHER HẤP DẪN KHI ĐẶT MÓN</h3>
                            <p class="text-muted">Tiết kiệm ngay với các mã giảm giá hot</p>
                        </div>
                    </div>
                    <div class="card-body">
                        <div class="row g-4">
                            <template v-for="(v, k) in list_voucher" :key="k">
                                <div class="col-6 col-sm-4 col-md-3 col-lg-2">
                                    <div class="voucher-card">
                                        <div class="voucher-image">
                                            <img :src="v.hinh_anh" class="img-fluid" :alt="v.ten_voucher"
                                                loading="lazy">
                                            <div class="voucher-overlay">
                                                <button class="btn-claim-voucher">
                                                    <i class="fa-solid fa-ticket"></i>
                                                </button>
                                            </div>
                                        </div>
                                        <div class="voucher-info">
                                            <h6 class="voucher-name">{{ v.ten_voucher }}</h6>
                                            <p class="voucher-restaurant">{{ v.ten_quan_an }}</p>
                                        </div>
                                    </div>
                                </div>
                            </template>
                        </div>
                        <div class="text-center mt-5">
                            <button class="btn-load-more">
                                <i class="fa-solid fa-tags me-2"></i>Xem Thêm Voucher
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section> -->

        <!-- Footer -->
        <footer class="main-footer">
            <!-- Newsletter Section -->
            <section class="newsletter-section">
                <div class="container">
                    <div class="row align-items-center">
                        <div class="col-lg-6">
                            <div class="newsletter-content">
                                <h3 class="newsletter-title">Đăng ký nhận thông tin ưu đãi</h3>
                                <p class="newsletter-desc">Nhận ngay các mã giảm giá và thông tin món ăn mới nhất</p>
                            </div>
                        </div>
                        <div class="col-lg-6">
                            <div class="newsletter-form">
                                <div class="input-group">
                                    <input type="email" class="form-control" placeholder="Nhập email của bạn...">
                                    <button class="btn btn-subscribe" type="button">
                                        <i class="fa-solid fa-paper-plane me-2"></i>Đăng ký
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Main Footer Content -->
            <section class="footer-content">
                <div class="container">
                    <div class="row">
                        <!-- Company Info -->
                        <div class="col-lg-4 col-md-6 mb-4">
                            <div class="footer-widget">
                                <div class="footer-logo mb-3">
                                    <img src="../../../assets/images/logoFood.png"
                                        alt="FoodZone" class="footer-logo-img">
                                    <span class="footer-brand-text">FoodZone</span>
                                </div>
                                <p class="footer-desc">
                                    FoodZone - Nền tảng giao đồ ăn hàng đầu Việt Nam. Kết nối bạn với hàng ngàn nhà hàng
                                    và món ăn ngon chỉ với vài cú nhấp chuột. Giao hàng nhanh, giá cả phải chăng.
                                </p>
                                <div class="social-links">
                                    <a href="#" class="social-link">
                                        <i class="fab fa-facebook-f"></i>
                                    </a>
                                    <a href="#" class="social-link">
                                        <i class="fab fa-instagram"></i>
                                    </a>
                                    <a href="#" class="social-link">
                                        <i class="fab fa-twitter"></i>
                                    </a>
                                    <a href="#" class="social-link">
                                        <i class="fab fa-youtube"></i>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <!-- Quick Links -->
                        <div class="col-lg-2 col-md-6 mb-4">
                            <div class="footer-widget">
                                <h5 class="footer-widget-title">Liên kết nhanh</h5>
                                <ul class="footer-links">
                                    <li><router-link to="/">Trang chủ</router-link></li>
                                    <li><router-link to="/khach-hang/mon-an">Món ăn</router-link></li>
                                    <li><router-link to="/khach-hang/list-quan-an">Quán ăn</router-link></li>
                                    <li><router-link to="/khach-hang/don-hang">Đơn hàng</router-link></li>
                                    <li><a href="#">Về chúng tôi</a></li>
                                </ul>
                            </div>
                        </div>

                        <!-- Services -->
                        <div class="col-lg-2 col-md-6 mb-4">
                            <div class="footer-widget">
                                <h5 class="footer-widget-title">Dịch vụ</h5>
                                <ul class="footer-links">
                                    <li><a href="#">Giao hàng tận nơi</a></li>
                                    <li><a href="#">Đặt hàng online</a></li>
                                    <li><a href="#">Hỗ trợ 24/7</a></li>
                                    <li><a href="#">Ưu đãi đặc biệt</a></li>
                                    <li><a href="#">Chương trình thành viên</a></li>
                                </ul>
                            </div>
                        </div>

                        <!-- Contact Info -->
                        <div class="col-lg-4 col-md-6 mb-4">
                            <div class="footer-widget">
                                <h5 class="footer-widget-title">Thông tin liên hệ</h5>
                                <div class="contact-info">
                                    <div class="contact-item">
                                        <div class="contact-icon">
                                            <i class="fa-solid fa-location-dot"></i>
                                        </div>
                                        <div class="contact-details">
                                            <span>Địa chỉ:</span>
                                            <p>999 Xuân Diệu, Hải Châu, Đà Nẵng</p>
                                        </div>
                                    </div>
                                    <div class="contact-item">
                                        <div class="contact-icon">
                                            <i class="fa-solid fa-phone"></i>
                                        </div>
                                        <div class="contact-details">
                                            <span>Hotline:</span>
                                            <p>1900 1234 (miễn phí)</p>
                                        </div>
                                    </div>
                                    <div class="contact-item">
                                        <div class="contact-icon">
                                            <i class="fa-solid fa-envelope"></i>
                                        </div>
                                        <div class="contact-details">
                                            <span>Email:</span>
                                            <p>support@foodzone.vn</p>
                                        </div>
                                    </div>
                                    <div class="contact-item">
                                        <div class="contact-icon">
                                            <i class="fa-solid fa-clock"></i>
                                        </div>
                                        <div class="contact-details">
                                            <span>Giờ phục vụ:</span>
                                            <p>24/7 - Giao hàng không ngừng nghỉ</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Footer Bottom -->
            <section class="footer-bottom">
                <div class="container">
                    <div class="row align-items-center">
                        <div class="col-lg-6">
                            <div class="copyright">
                                <p>&copy; 2024 FoodZone. Tất cả quyền được bảo lưu.</p>
                            </div>
                        </div>
                        <div class="col-lg-6">
                            <div class="footer-bottom-links">
                                <a href="#">Chính sách bảo mật</a>
                                <a href="#">Điều khoản sử dụng</a>
                                <a href="#">Hỗ trợ</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </footer>
    </div>
</template>

<script>
import axios from 'axios';
export default {
    data() {
        return {
            phanLoai: [],
            quanAn: [],
            monAnData: [],
            originalMonAnData: [],
            list_voucher: [],
            list_quan_an_sale: [],
            isLoading: true,
            countdown: {
                hours: 0,
                minutes: 0,
                seconds: 0
            },
            countdownInterval: null,
            // Set thời gian cố định bạn muốn
            targetTime: {
                hour: 18,    // 18h = 6 PM
                minute: 0,   // 0 phút
                second: 0    // 0 giây
            },
            // Phân trang cho quán ăn sale
            saleRestaurantsLimit: 8,
            // Phân trang cho quán ăn yêu thích
            restaurantsLimit: 6,
            // Phân trang cho món ăn
            foodItemsLimit: 12,
            // Filter state
            selectedCategory: null,
            selectedPriceRange: 'all',
            // CSS management
            styleElement: null,
        };
    },
    computed: {
        displayedSaleRestaurants() {
            return this.list_quan_an_sale.slice(0, this.saleRestaurantsLimit);
        },
        displayedRestaurants() {
            return this.quanAn.slice(0, this.restaurantsLimit);
        },
        displayedFoodItems() {
            return this.monAnData.slice(0, this.foodItemsLimit);
        }
    },
    created() {
        this.loadData();
    },
    mounted() {
        this.startCountdown();
        this.loadCSS();
    },

    beforeUnmount() {
        this.resetCountdown();
        this.unloadCSS();
    },
    methods: {
        // Load CSS dynamically to avoid conflicts
        loadCSS() {
            if (!this.styleElement) {
                this.styleElement = document.createElement('link');
                this.styleElement.rel = 'stylesheet';
                this.styleElement.href = new URL('./homepage.css', import.meta.url).href;
                this.styleElement.setAttribute('data-vue-homepage', '');
                document.head.appendChild(this.styleElement);
            }
        },

        // Remove CSS when component unmounts
        unloadCSS() {
            if (this.styleElement && this.styleElement.parentNode) {
                this.styleElement.parentNode.removeChild(this.styleElement);
                this.styleElement = null;
            }
            // Also remove any orphaned homepage stylesheets
            const orphanedStyles = document.querySelectorAll('[data-vue-homepage]');
            orphanedStyles.forEach(style => style.remove());
        },

        loadData() {
            this.isLoading = true;
            axios
                .get('http://127.0.0.1:8000/api/khach-hang/trang-chu/data')
                .then((res) => {
                    console.log('API Response:', res.data); // Debug log
                    this.monAnData = res.data.mon_an || [];
                    this.originalMonAnData = res.data.mon_an || [];
                    this.quanAn = res.data.quan_an_yeu_thich || [];
                    this.list_quan_an_sale = res.data.quan_an_sale || [];
                    this.list_voucher = res.data.voucher || [];
                    this.phanLoai = res.data.phan_loai || [];
                    this.isLoading = false;
                })
                .catch((error) => {
                    console.error('API Error:', error); // Debug log
                    this.isLoading = false;

                    // Khởi tạo mặc định để tránh lỗi
                    this.monAnData = [];
                    this.originalMonAnData = [];
                    this.quanAn = [];
                    this.list_quan_an_sale = [];
                    this.list_voucher = [];
                    this.phanLoai = [];

                    if (error.response && error.response.data && error.response.data.errors) {
                        const list = Object.values(error.response.data.errors);
                        list.forEach((v, i) => {
                            this.$toast.error(v[0]);
                        });
                    } else {
                        this.$toast.error('Không thể tải dữ liệu. Vui lòng thử lại sau.');
                    }
                })
        },
        filterByPrice(range) {
            switch (range) {
                case "under50":
                    this.monAnData = this.originalMonAnData.filter(
                        (item) => item.gia_khuyen_mai < 50000
                    );
                    break;
                case "50to100":
                    this.monAnData = this.originalMonAnData.filter(
                        (item) => item.gia_khuyen_mai >= 50000 && item.gia_khuyen_mai <= 100000
                    );
                    break;
                case "100to200":
                    this.monAnData = this.originalMonAnData.filter(
                        (item) => item.gia_khuyen_mai > 100000 && item.gia_khuyen_mai <= 200000
                    );
                    break;
                case "200to300":
                    this.monAnData = this.originalMonAnData.filter(
                        (item) => item.gia_khuyen_mai > 200000 && item.gia_khuyen_mai <= 300000
                    );
                    break;
                case "above300":
                    this.monAnData = this.originalMonAnData.filter(
                        (item) => item.gia_khuyen_mai > 300000
                    );
                    break;
                default:
                    this.monAnData = this.originalMonAnData;
                    break;
            }
        },
        chonDanhMuc(id) {
            // Lọc món ăn theo danh mục
            this.monAnData = this.originalMonAnData.filter(
                (item) => item.id_danh_muc === id
            );
            // Reset price filter khi chọn danh mục mới
            this.selectedPriceRange = 'all';
        },

        // Thêm methods countdown
        getTargetEndTime() {
            const now = new Date();
            const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

            // Tạo thời gian đích hôm nay
            const targetTime = new Date(today);
            targetTime.setHours(this.targetTime.hour);
            targetTime.setMinutes(this.targetTime.minute);
            targetTime.setSeconds(this.targetTime.second);

            // Nếu thời gian đích đã qua hôm nay, chuyển sang ngày mai
            if (targetTime.getTime() <= now.getTime()) {
                targetTime.setDate(targetTime.getDate() + 1);
            }

            return targetTime.getTime();
        },

        startCountdown() {
            const endTime = this.getTargetEndTime();

            this.countdownInterval = setInterval(() => {
                const now = new Date().getTime();
                const timeLeft = endTime - now;

                if (timeLeft > 0) {
                    this.countdown.hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                    this.countdown.minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
                    this.countdown.seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
                } else {
                    // Đã đến 18h - reset countdown cho ngày mai
                    this.countdown.hours = 0;
                    this.countdown.minutes = 0;
                    this.countdown.seconds = 0;
                    clearInterval(this.countdownInterval);

                    // Tự động bắt đầu đếm cho ngày mai
                    setTimeout(() => {
                        this.startCountdown();
                    }, 1000);

                    console.log('Đã đến 18h! Sale bắt đầu!');
                }
            }, 1000);
        },

        resetCountdown() {
            if (this.countdownInterval) {
                clearInterval(this.countdownInterval);
            }
        },

        // Hàm để thay đổi thời gian đích
        setTargetTime(hour, minute = 0, second = 0) {
            this.targetTime.hour = hour;
            this.targetTime.minute = minute;
            this.targetTime.second = second;

            this.resetCountdown();
            this.startCountdown();
        },

        // Load more quán ăn sale
        loadMoreSaleRestaurants() {
            this.saleRestaurantsLimit += 8; // Mỗi lần load thêm 8 quán
        },

        // Load more quán ăn yêu thích
        loadMoreRestaurants() {
            this.restaurantsLimit += 6; // Mỗi lần load thêm 6 quán
        },

        // Load more món ăn
        loadMoreFoodItems() {
            this.foodItemsLimit += 12; // Mỗi lần load thêm 12 món
        },

        // Reset all filters
        resetFilter() {
            this.selectedCategory = null;
            this.selectedPriceRange = 'all';
            this.monAnData = this.originalMonAnData;
        },

        // Reset price filter only
        resetPriceFilter() {
            this.monAnData = this.originalMonAnData;
            // Reapply category filter if selected
            if (this.selectedCategory !== null) {
                this.chonDanhMuc(this.selectedCategory);
            }
        },

        // Load món ăn by category (for "Tất cả" button)
        loadMonAnByCategory() {
            this.monAnData = this.originalMonAnData;
            this.selectedPriceRange = 'all';
        },

        // Get icon cho từng danh mục dựa trên tên
        getCategoryIcon(tenDanhMuc) {
            const name = (tenDanhMuc || '').toLowerCase();

            // Map tên danh mục với icon tương ứng
            if (name.includes('cơm') || name.includes('com')) {
                return 'fa-solid fa-bowl-rice';
            } else if (name.includes('phở') || name.includes('pho') || name.includes('bún') || name.includes('bun') || name.includes('miến')) {
                return 'fa-solid fa-bowl-food';
            } else if (name.includes('gà') || name.includes('ga') || name.includes('vịt') || name.includes('vit')) {
                return 'fa-solid fa-drumstick-bite';
            } else if (name.includes('pizza')) {
                return 'fa-solid fa-pizza-slice';
            } else if (name.includes('burger') || name.includes('hamburger')) {
                return 'fa-solid fa-burger';
            } else if (name.includes('mì') || name.includes('mi') || name.includes('mỳ') || name.includes('my')) {
                return 'fa-solid fa-bowl-food';
            } else if (name.includes('hải sản') || name.includes('hai san') || name.includes('cá') || name.includes('ca')) {
                return 'fa-solid fa-fish';
            } else if (name.includes('lẩu') || name.includes('lau')) {
                return 'fa-solid fa-fire-burner';
            } else if (name.includes('bánh') || name.includes('banh') || name.includes('cake')) {
                return 'fa-solid fa-cake-candles';
            } else if (name.includes('kem') || name.includes('ice cream')) {
                return 'fa-solid fa-ice-cream';
            } else if (name.includes('đồ uống') || name.includes('do uong') || name.includes('nước') || name.includes('nuoc') || name.includes('drink')) {
                return 'fa-solid fa-mug-hot';
            } else if (name.includes('chay') || name.includes('vegetarian')) {
                return 'fa-solid fa-leaf';
            } else if (name.includes('trà') || name.includes('tra') || name.includes('tea') || name.includes('cafe') || name.includes('coffee')) {
                return 'fa-solid fa-coffee';
            } else if (name.includes('món ăn vặt') || name.includes('snack') || name.includes('vặt')) {
                return 'fa-solid fa-cookie-bite';
            } else if (name.includes('salad')) {
                return 'fa-solid fa-salad';
            } else if (name.includes('thịt') || name.includes('thit') || name.includes('meat') || name.includes('steak')) {
                return 'fa-solid fa-bacon';
            } else if (name.includes('món tây') || name.includes('âu') || name.includes('western')) {
                return 'fa-solid fa-utensils';
            } else if (name.includes('nhật') || name.includes('sushi') || name.includes('ramen')) {
                return 'fa-solid fa-fish-fins';
            } else if (name.includes('hàn') || name.includes('korea')) {
                return 'fa-solid fa-fire';
            } else {
                // Icon mặc định
                return 'fa-solid fa-utensils';
            }
        }
    },
};
</script>

<style scoped></style>
