import {renderOrderSummary} from './checkout/orderSummary.js';
import {renderPaymentSummary} from './checkout/paymentSummary.js';
import { loadProducts } from '../data/products.js';
import { loadCart } from '../data/cart.js';
// import '../data/cart-class.js';
// import '../data/backend-practice.js';

/*
new Promise((resolve) => {
    console.log('start promises')
    loadProducts(() => {
        console.log('finish loading');
        resolve();
    });
}).then(() => {
    renderOrderSummary();
    renderPaymentSummary();
})
*/

loadProducts(() => {
    l 
    renderOrderSummary();
    renderPaymentSummary();
});
