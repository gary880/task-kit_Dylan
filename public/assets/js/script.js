"use strict";

$(function () {
    $('.btn-toggle-password').on('click', async () => {
        const passwordField = $('.password-field');
        const toggleIcon = $('.toggle-icon');
        const type = passwordField.attr('type') === 'password' ? 'text' : 'password';

        passwordField.attr('type', type);
        toggleIcon.toggleClass('bi-eye bi-eye-slash');
    });
});

/**
 * Your code goes here :-)
 */
