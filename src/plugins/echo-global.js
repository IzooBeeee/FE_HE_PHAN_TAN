import axios from 'axios';

function formatCurrency(amount) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(amount);
}

// Hàm lấy user info từ API
async function getUserInfo() {
  // Thử lấy từ localStorage trước
  const userStr = localStorage.getItem('user');
  if (userStr) {
    try {
      return JSON.parse(userStr);
    } catch (e) {
      console.warn('Cannot parse user from localStorage');
    }
  }

  // Nếu không có, gọi API để lấy user info
  const token = localStorage.getItem('shipper_login') || 
                localStorage.getItem('quan_an_login') || 
                localStorage.getItem('khach_hang_login');
  
  if (!token) {
    return null;
  }

  // Xác định loại user và gọi API tương ứng
  let apiUrl = '';
  if (localStorage.getItem('shipper_login')) {
    apiUrl = 'http://127.0.0.1:8000/api/shipper/data-login';
  } else if (localStorage.getItem('quan_an_login')) {
    apiUrl = 'http://127.0.0.1:8000/api/quan-an/data-login';
  } else if (localStorage.getItem('khach_hang_login')) {
    apiUrl = 'http://127.0.0.1:8000/api/khach-hang/data-login';
  }

  if (!apiUrl) {
    return null;
  }

  try {
    const response = await axios.get(apiUrl, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (response.data.status && response.data.data) {
      return response.data.data;
    }
  } catch (error) {
    console.error('Error fetching user info:', error);
  }

  return null;
}

// Hàm xác định user type - QUAN TRỌNG: Phải check token trước
function getUserType(user) {
  if (!user) {
    // Nếu không có user object, check token trong localStorage
    if (localStorage.getItem('shipper_login')) {
      return 'shipper';
    }
    if (localStorage.getItem('quan_an_login')) {
      return 'quan_an';
    }
    if (localStorage.getItem('khach_hang_login')) {
      return 'khach_hang';
    }
    return null;
  }

  // Ưu tiên check token trong localStorage (chính xác hơn)
  if (localStorage.getItem('shipper_login')) {
    return 'shipper';
  }
  if (localStorage.getItem('quan_an_login')) {
    return 'quan_an';
  }
  if (localStorage.getItem('khach_hang_login')) {
    return 'khach_hang';
  }

  // Nếu không có token, thử check từ user object
  if (user.loai_tai_khoan) {
    const type = user.loai_tai_khoan.toLowerCase();
    // Chỉ return nếu match với token
    if (type === 'shipper' && localStorage.getItem('shipper_login')) return 'shipper';
    if ((type === 'quan_an' || type === 'quanan') && localStorage.getItem('quan_an_login')) return 'quan_an';
    if (type === 'khach_hang' && localStorage.getItem('khach_hang_login')) return 'khach_hang';
  }
  
  if (user.type) {
    const type = user.type.toLowerCase();
    if (type === 'shipper' && localStorage.getItem('shipper_login')) return 'shipper';
    if ((type === 'quan_an' || type === 'quanan') && localStorage.getItem('quan_an_login')) return 'quan_an';
    if (type === 'khach_hang' && localStorage.getItem('khach_hang_login')) return 'khach_hang';
  }
  
  if (user.role) {
    const type = user.role.toLowerCase();
    if (type === 'shipper' && localStorage.getItem('shipper_login')) return 'shipper';
    if ((type === 'quan_an' || type === 'quanan') && localStorage.getItem('quan_an_login')) return 'quan_an';
    if (type === 'khach_hang' && localStorage.getItem('khach_hang_login')) return 'khach_hang';
  }

  return null;
}

export default {
  install(app) {
    // Đợi một chút để đảm bảo Echo đã được khởi tạo
    setTimeout(async () => {
      if (!window.Echo) {
        console.error('❌ Echo chưa được khởi tạo!');
        return;
      }

      const echo = window.Echo;
      
      // Lấy user info
      const user = await getUserInfo();
      if (!user) {
        console.warn('⚠️ Không thể lấy thông tin user, bỏ qua global listeners');
        return;
      }

      const userId = user.id;
      const userType = getUserType(user);

      console.log('🔔 Setup global Echo listeners...', { userType, userId });

      // ===========================================
      // SHIPPER - Listen đơn hàng mới
      // CHỈ SHIPPER mới subscribe all-shippers
      // ===========================================
      if (userType === 'shipper' || userType === 'Shipper') {
        console.log('✅ [GLOBAL] User là Shipper - Subscribe all-shippers');
        try {
          echo.private('all-shippers')
            .subscribed(() => {
              console.log('✅ [GLOBAL] Subscribed to all-shippers');
            })
            .error((error) => {
              console.error('❌ [GLOBAL] Subscribe all-shippers error:', error);
              
              if (error && (error.status === 403 || error.type === 'AuthError')) {
                console.error('🔴 [GLOBAL] Lỗi 403: Backend từ chối quyền truy cập all-shippers');
                console.error('💡 BACKEND CẦN FIX routes/channels.php - channel all-shippers phải return true');
              }
            })
            .listen('.don-hang.moi', (data) => {
              console.log('🔔 [GLOBAL] Đơn hàng mới (Shipper):', data);
              
              const maDonHang = data.don_hang?.ma_don_hang || data.ma_don_hang || data.id || 'N/A';
              const tongTien = data.don_hang?.tong_tien || data.tong_tien || 0;
              
              // Dispatch custom event để show notification
              window.dispatchEvent(new CustomEvent('show-notification', {
                detail: {
                  message: `📦 Đơn hàng mới #${maDonHang} - ${formatCurrency(tongTien)}`,
                  type: 'success',
                  duration: 8000
                }
              }));
            });
        } catch (error) {
          console.error('❌ [GLOBAL] Error setting up shipper listener:', error);
        }
      }

      // ===========================================
      // QUÁN ĂN - Listen đơn hàng mới
      // CHỈ QUÁN ĂN mới subscribe quan-an.{id}
      // KHÔNG subscribe all-shippers
      // ===========================================
      if ((userType === 'quan_an' || userType === 'quanan') && userId) {
        console.log('✅ [GLOBAL] User là Quán Ăn - Subscribe quan-an.{id} (KHÔNG subscribe all-shippers)');
        try {
          // Sử dụng id hoặc id_quan_an tùy vào cấu trúc data
          const quanAnId = user.id_quan_an || userId;
          
          // QUAN TRỌNG: Chỉ subscribe quan-an.{id}, KHÔNG subscribe all-shippers
          echo.private(`quan-an.${quanAnId}`)
            .subscribed(() => {
              console.log(`✅ [GLOBAL] Subscribed to quan-an.${quanAnId}`);
            })
            .error((error) => {
              console.error('❌ [GLOBAL] Subscribe quan-an error:', error);
              
              if (error && (error.status === 403 || error.type === 'AuthError')) {
                console.error('🔴 [GLOBAL] Lỗi 403: Backend từ chối quyền truy cập quan-an');
                console.error('💡 BACKEND CẦN FIX routes/channels.php - channel quan-an.{id}');
              }
            })
            .listen('.don-hang.moi', (data) => {
              console.log('🔔 [GLOBAL] Đơn hàng mới (Quán Ăn):', data);
              
              const maDonHang = data.don_hang?.ma_don_hang || data.ma_don_hang || data.id || 'N/A';
              const tongTien = data.don_hang?.tong_tien || data.tong_tien || 0;
              
              window.dispatchEvent(new CustomEvent('show-notification', {
                detail: {
                  message: `🎉 Đơn hàng mới #${maDonHang} - ${formatCurrency(tongTien)}`,
                  type: 'success',
                  duration: 8000
                }
              }));
            });
        } catch (error) {
          console.error('❌ [GLOBAL] Error setting up quan-an listener:', error);
        }
      }

      // ===========================================
      // KHÁCH HÀNG - Listen đơn hàng hoàn thành
      // CHỈ KHÁCH HÀNG mới subscribe khach-hang.{id}
      // ===========================================
      if (userType === 'khach_hang' && userId) {
        console.log('✅ [GLOBAL] User là Khách Hàng - Subscribe khach-hang.{id}');
        try {
          echo.private(`khach-hang.${userId}`)
            .subscribed(() => {
              console.log(`✅ [GLOBAL] Subscribed to khach-hang.${userId}`);
            })
            .error((error) => {
              console.error('❌ [GLOBAL] Subscribe khach-hang error:', error);
              
              if (error && (error.status === 403 || error.type === 'AuthError')) {
                console.error('🔴 [GLOBAL] Lỗi 403: Backend từ chối quyền truy cập khach-hang');
                console.error('💡 BACKEND CẦN FIX routes/channels.php - channel khach-hang.{id}');
              }
            })
            .listen('.don-hang.hoan-thanh', (data) => {
              console.log('🔔 [GLOBAL] Đơn hàng hoàn thành (Khách Hàng):', data);
              
              const maDonHang = data.don_hang?.ma_don_hang || data.ma_don_hang || data.id || 'N/A';
              
              window.dispatchEvent(new CustomEvent('show-notification', {
                detail: {
                  message: `✅ Đơn hàng #${maDonHang} đã được giao thành công!`,
                  type: 'success',
                  duration: 8000
                }
              }));
            })
            .listen('.don-hang.da-nhan', (data) => {
              console.log('🔔 [GLOBAL] Shipper đã nhận đơn (Khách Hàng):', data);
              
              const maDonHang = data.don_hang?.ma_don_hang || data.ma_don_hang || data.id || 'N/A';
              
              window.dispatchEvent(new CustomEvent('show-notification', {
                detail: {
                  message: `🚚 Shipper đã nhận đơn hàng #${maDonHang} của bạn!`,
                  type: 'info',
                  duration: 6000
                }
              }));
            })
            .listen('.don-hang.da-xong', (data) => {
              console.log('🔔 [GLOBAL] Quán đã làm xong (Khách Hàng):', data);
              
              const maDonHang = data.don_hang?.ma_don_hang || data.ma_don_hang || data.id || 'N/A';
              
              window.dispatchEvent(new CustomEvent('show-notification', {
                detail: {
                  message: `✅ Quán đã làm xong đơn hàng #${maDonHang} của bạn!`,
                  type: 'success',
                  duration: 6000
                }
              }));
            });
        } catch (error) {
          console.error('❌ [GLOBAL] Error setting up khach-hang listener:', error);
        }
      }
    }, 1000);
  }
};

