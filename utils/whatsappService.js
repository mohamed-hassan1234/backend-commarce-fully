// Free WhatsApp notification service using click-to-chat links
const sendWhatsAppNotification = async (order) => {
  try {
    console.log('📱 Using FREE WhatsApp notification method');
    
    // Format phone numbers
    const formatPhoneNumber = (phone) => {
      if (!phone) return null;
      
      let cleaned = phone.replace(/\D/g, '');
      if (cleaned.startsWith('0')) cleaned = cleaned.substring(1);
      if (!cleaned.startsWith('252') && cleaned.length === 9) cleaned = '252' + cleaned;
      return cleaned;
    };

    const customerNumber = formatPhoneNumber(order.customerInfo?.whatsapp);
    const adminNumber = formatPhoneNumber(process.env.ADMIN_WHATSAPP || '612560774');

    // Validate numbers
    if (!customerNumber) {
      console.error('❌ No valid customer WhatsApp number provided');
      return false;
    }

    console.log('Customer WhatsApp:', customerNumber);
    console.log('Admin WhatsApp:', adminNumber);

    // Create order summary
    const itemsList = order.items.map(item => 
      `*${item.name || item.title}* (${item.brand || 'No Brand'})
Quantity: ${item.quantity}
Price: $${item.price} each | Total: $${(item.price * item.quantity).toFixed(2)}
${item.description ? `Description: ${item.description.substring(0, 50)}...` : ''}
───────────────────`
    ).join('\n');

    // Create messages
    const customerMessage = `🛍️ THANK YOU FOR YOUR ORDER!

Your order #${order._id} has been received!

ORDER DETAILS:
${itemsList}

TOTAL: $${order.totalPrice}

We will process your order shortly and contact you for confirmation.

Delivery Address:
${order.customerInfo?.address || 'Not specified'}

Additional Notes:
${order.customerInfo?.description || 'None'}

Thank you for shopping with us! 🎉`;

    const adminMessage = `🛒 NEW ORDER ALERT!

Order #: ${order._id}
Customer: ${order.customerInfo?.name || 'Not provided'}
WhatsApp: ${order.customerInfo?.whatsapp || 'Not provided'}
Address: ${order.customerInfo?.address || 'Not specified'}

ORDER ITEMS:
${itemsList}

TOTAL: $${order.totalPrice}

Customer Notes:
${order.customerInfo?.description || 'None'}

Order Date: ${new Date(order.orderDate).toLocaleString()}`;

    // Generate WhatsApp links
    const customerWhatsAppLink = `https://wa.me/${customerNumber}?text=${encodeURIComponent(customerMessage)}`;
    const adminWhatsAppLink = `https://wa.me/${adminNumber}?text=${encodeURIComponent(adminMessage)}`;

    console.log('==========================================');
    console.log('📋 WHATSAPP NOTIFICATION LINKS');
    console.log('==========================================');
    console.log('Customer WhatsApp Link:');
    console.log(customerWhatsAppLink);
    console.log('\nAdmin WhatsApp Link:');
    console.log(adminWhatsAppLink);
    console.log('==========================================');
    console.log('📝 INSTRUCTIONS:');
    console.log('1. Open these links in your browser');
    console.log('2. WhatsApp will open with the message pre-filled');
    console.log('3. Click send to notify the customer and yourself');
    console.log('==========================================');

    // Return the links (they will be saved by the route)
    return {
      customer: customerWhatsAppLink,
      admin: adminWhatsAppLink,
      success: true
    };

  } catch (error) {
    console.error('❌ Error generating WhatsApp links:', error.message);
    return { success: false };
  }
};

export default sendWhatsAppNotification;