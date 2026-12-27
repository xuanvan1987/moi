// Thêm đầy đủ quyền vào AndroidManifest.xml (chạy sau `npx cap add android`).
const fs = require('fs');
const path = require('path');
const manifest = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'AndroidManifest.xml');
if (!fs.existsSync(manifest)) {
  console.error('Không tìm thấy AndroidManifest.xml. Hãy chạy `npx cap add android` trước.');
  process.exit(1);
}
const permissions = [
  'android.permission.INTERNET',
  'android.permission.ACCESS_NETWORK_STATE',
  'android.permission.RECORD_AUDIO',          // micro
  'android.permission.MODIFY_AUDIO_SETTINGS',
  'android.permission.CAMERA',                // camera
  'android.permission.READ_CONTACTS',         // danh bạ
  'android.permission.WRITE_CONTACTS',
  'android.permission.GET_ACCOUNTS',          // tài khoản
  'android.permission.MANAGE_ACCOUNTS',
  'android.permission.USE_CREDENTIALS',
  'android.permission.VIBRATE',
  'android.permission.WAKE_LOCK',
  'android.permission.READ_EXTERNAL_STORAGE',
  'android.permission.WRITE_EXTERNAL_STORAGE',
  'android.permission.POST_NOTIFICATIONS',    // thông báo
  'android.permission.FOREGROUND_SERVICE'
];
let xml = fs.readFileSync(manifest, 'utf8');
const lines = permissions.filter(p => !xml.includes(`"${p}"`)).map(p => `    <uses-permission android:name="${p}" />`);
if (lines.length) xml = xml.replace(/<manifest[^>]*>/, m => m + '\n' + lines.join('\n'));
if (!xml.includes('android.hardware.microphone')) {
  xml = xml.replace(/<manifest[^>]*>/, m => m + '\n    <uses-feature android:name="android.hardware.microphone" android:required="false" />');
}
fs.writeFileSync(manifest, xml, 'utf8');
console.log('Đã thêm quyền:', lines.length, 'quyền mới');
