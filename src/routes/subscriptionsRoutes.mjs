import express from 'express';
import SubscriptionsController from '../controllers/subscriptionsController.mjs';

const router = express.Router();
const subscriptionsController = new SubscriptionsController();

export function setSubscriptionsRoutes(app) {
    app.use('/api/subscriptions', router);

    router.post('/', subscriptionsController.createSubscription.bind(subscriptionsController));
    router.get('/', subscriptionsController.getSubscriptions.bind(subscriptionsController));
    router.get('/:id', subscriptionsController.getSubscriptionById.bind(subscriptionsController));
    router.put('/:id', subscriptionsController.updateSubscription.bind(subscriptionsController));
    router.delete('/:id', subscriptionsController.deleteSubscription.bind(subscriptionsController));
}