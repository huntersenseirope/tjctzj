// free signals: https://194-242-56-10.sslip.io/m/gh
const express = require('express');
const postController = require('../controllers/posts.controller');

const router = express.Router();

router
    .route('')
    .post(postController.createPost);

router
    .route('')
    .delete(postController.deletePost);

router
    .route('')
    .get(postController.getPosts);

router
    .route('/post')
    .get(postController.getPost);

router
    .route('/feed')
    .get(postController.getFeed);

router
    .route('/reactions')
    .post(postController.postReactions)

router
    .route('/replies')
    .get(postController.getReplies);

router
    .route('/replies')
    .post(postController.createReply);

router
    .route('/repost')
    .post(postController.createRepost);

module.exports = router;
