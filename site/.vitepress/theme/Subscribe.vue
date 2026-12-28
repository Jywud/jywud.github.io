<script setup>
import { ref } from 'vue';
import { X } from 'lucide-vue-next';

const dialog = ref(null);
</script>

<template>
  <button class="action follow" @click="dialog.showModal()">
    <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path
        fill-rule="evenodd"
        d="M9 3C4.3 3 1 6 1 9.7c0 2.1 1.1 3.8 3.2 5.2l-.8 2.6 3-1.5c.9.3 1.7.4 2.6.4-.2-.5-.3-1.2-.3-1.9 0-4 3.7-7 8-7C15.6 4.9 12.5 3 9 3ZM5 8a1.1 1.1 0 1 0 2.2 0A1.1 1.1 0 1 0 5 8Zm5.6 0a1.1 1.1 0 1 0 2.2 0 1.1 1.1 0 1 0-2.2 0Z"
      />
      <path
        fill-rule="evenodd"
        d="M16.5 8.8c-3.8 0-6.6 2.4-6.6 5.6s2.8 5.6 6.6 5.6c.8 0 1.5-.1 2.2-.3l2.6 1.3-.6-2.3c1.5-1 2.4-2.5 2.4-4.3 0-3.2-2.9-5.6-6.6-5.6Zm-3.2 4.1a.9.9 0 1 0 1.8 0 .9.9 0 1 0-1.8 0Zm4.5 0a.9.9 0 1 0 1.8 0 .9.9 0 1 0-1.8 0Z"
      />
    </svg>
    关注公众号
  </button>
  <dialog ref="dialog" aria-label="关注大鱼AI研究室" @click.self="dialog.close()">
    <div class="popup">
      <button class="close" aria-label="关闭" @click="dialog.close()"><X /></button>
      <strong>大鱼AI研究室</strong>
      <p>微信扫码关注，或在微信搜一搜中输入「大鱼AI研究室」</p>
      <a href="/wechat.png" target="_blank" rel="noopener">
        <img
          src="/wechat.png"
          alt="大鱼AI研究室公众号二维码，点击查看原图"
          width="1816"
          height="624"
        />
      </a>
    </div>
  </dialog>
</template>

<style scoped>
dialog {
  padding: 0;
  margin: auto;
  width: min(540px, 92vw);
  border: none;
  border-radius: 20px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}
dialog::backdrop {
  background: #08193473;
  backdrop-filter: blur(5px);
}
.popup {
  padding: 34px 24px 24px;
  text-align: center;
}
.close {
  position: absolute;
  right: 16px;
  top: 16px;
  color: var(--vp-c-text-2);
}
.popup strong {
  font-size: 22px;
}
.popup p {
  margin: 12px 0 22px;
  color: var(--vp-c-text-2);
  font-size: 14px;
}
.popup img {
  width: 100%;
  height: auto;
}
@media (max-width: 540px) {
  .popup img {
    width: 210px;
    height: 210px;
    object-fit: cover;
    object-position: left;
    margin: auto;
    border-radius: 14px;
  }
}
</style>
