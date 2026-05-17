<x-mail::message>
# Verifikasi Email Anda

Halo! Terima kasih telah mendaftar di **Spendly**. Gunakan kode OTP di bawah ini untuk memverifikasi alamat email Anda.

<x-mail::panel>
<h1 style="text-align: center; letter-spacing: 5px; font-size: 32px; margin: 0;">{{ $otp }}</h1>
</x-mail::panel>

Kode ini akan kedaluwarsa dalam **15 menit**. Jika Anda tidak merasa melakukan pendaftaran ini, silakan abaikan email ini.

Terima kasih,<br>
Tim {{ config('app.name') }}
</x-mail::message>
