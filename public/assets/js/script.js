"use strict";

$(function () {
    $('.btn-toggle-password').on('click', () => {
        const passwordField = $('.password-field');
        const toggleIcon = $('.toggle-icon');
        const type = passwordField.attr('type') === 'password' ? 'text' : 'password';

        passwordField.attr('type', type);
        toggleIcon.toggleClass('bi-eye bi-eye-slash');
    });

    $('#btn-load-key').on('click', async (e) => {
        e.preventDefault();

        const file = $('#key-file')[0].files[0];
        const passphrase = $('#loadPassword').val();

        if (!file) {
            alert('Please select a private key file.');
            return;
        }

        if (!passphrase) {
            alert('Please enter the key password.');
            return;
        }

        try {
            const armoredKey = await readFileAsText(file);
            const result = await loadPrivateKey(armoredKey, passphrase);

            $('#key-timestamp').text(formatKeyTime(result.createdAt));
            $('.privkey-loaded').removeClass('visually-hidden');
            $('#loadPassword').val('');
        } catch (error) {
            alert('Invalid key file or wrong password.');
        }
    });
});

function readFileAsText(file) {
    return new Promise((resolve, reject) => {
        if (!file) {
            reject(new Error('No file selected'));
            return;
        }

        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(reader.error);

        reader.readAsText(file);
    });
}

async function loadPrivateKey(armoredKey, passphrase) {
    const privateKey = await openpgp.readPrivateKey({ armoredKey });
    const decryptedKey = await openpgp.decryptKey({ privateKey, passphrase });

    return {
        key: decryptedKey,
        createdAt: decryptedKey.getCreationTime()
    };
}

function formatKeyTime(date) {
    return date.toLocaleString('en-GB').replace(',', '');
}