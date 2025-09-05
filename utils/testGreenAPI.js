// utils/testGreenAPI.js
import sendWhatsAppNotification from './whatsappService.js';

const testWhatsApp = async () => {
  console.log('==========================================');
  console.log('🔍 GREENAPI WHATSAPP INTEGRATION TEST');
  console.log('==========================================');
  
  // Test with different number formats
  const testNumbers = [
    '252612560774', // International format
    '0612560774',   // Local format
    '+252612560774' // With plus sign
  ];

  for (const testNumber of testNumbers) {
    console.log('\n──────────────────────────────────────────');
    console.log(`Testing with number: ${testNumber}`);
    console.log('──────────────────────────────────────────');
    
    const testOrder = {
      _id: 'TEST_' + Date.now(),
      totalPrice: 99.99,
      customerInfo: {
        whatsapp: testNumber,
        address: 'Test Address 123, Mogadishu'
      },
      items: [
        {
          name: 'Test Product',
          quantity: 2,
          price: 49.99
        },
        {
          name: 'Another Product',
          quantity: 1,
          price: 29.99
        }
      ]
    };

    try {
      const result = await sendWhatsAppNotification(testOrder);
      console.log(`✅ Test with ${testNumber}:`, result ? 'SUCCESS' : 'FAILED');
      
      if (result) {
        console.log('🎉 WhatsApp integration is working correctly!');
        break; // Stop testing if one works
      }
    } catch (error) {
      console.error(`❌ Test with ${testNumber} failed:`, error.message);
    }
  }

  console.log('\n==========================================');
  console.log('📋 TROUBLESHOOTING CHECKLIST:');
  console.log('1. ✅ Check GREENAPI_ID_INSTANCE in .env file');
  console.log('2. ✅ Check GREENAPI_API_TOKEN in .env file');
  console.log('3. ✅ Ensure GreenAPI account is activated');
  console.log('4. ✅ Ensure WhatsApp is authorized in GreenAPI dashboard');
  console.log('5. ✅ Check if you have sufficient balance (if required)');
  console.log('==========================================\n');
};

// Run test if executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  testWhatsApp();
}

export default testWhatsApp;