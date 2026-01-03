// تحقق من رمز الدخول
function checkAccessCode() {
    const code = document.getElementById('accessCodeInput').value;
    if (code === "11223344") {
        document.getElementById('loginScreen').style.display = 'none';
        document.querySelector('.container').style.display = 'block';
    } else {
        const error = document.getElementById('loginError');
        error.style.display = 'block';
        setTimeout(()=>{error.style.display='none';},2000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.container').style.display = 'none';
    document.getElementById('loginScreen').style.display = 'flex';
});

// إعدادات Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBQhkhhbtOzFcCwrwy_Zs1q9lVWBll4Jg0",
  authDomain: "tesst-eb217.firebaseapp.com",
  projectId: "tesst-eb217",
  storageBucket: "tesst-eb217.firebasestorage.app",
  messagingSenderId: "687907952608",
  appId: "1:687907952608:web:7f313d737f5a367cb5bd85",
  measurementId: "G-E8830YEP5B"
};

// تهيئة Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

let members = [];
let withdrawals = { montather: 0, alaa: 0 };
let currentEditIndex = null;

// جلب البيانات فوراً عند فتح التطبيق
function loadData() {
    db.collection("members").orderBy("createdAt", "desc").onSnapshot((snapshot) => {
        members = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        renderMembers();
    });
    db.collection("finance").doc("withdrawals").onSnapshot((doc) => {
        if (doc.exists) {
            withdrawals = doc.data();
            renderMembers();
        }
    });
}

// باقي الكود كما هو (addMember, withdraw, renew, toggleFreeze, saveEdit, renderMembers, openFinanceModal...)