<template>
  <section id="contact" class="section-wrap ct-section" :class="{ 'is-scream': isScream }">
    <div class="container-xl">

      <!-- Header -->
      <div class="sec-head" v-motion-fade-visible-once>
        <span class="eyebrow">{{ t('contact.eyebrow') }}</span>
        <h2 class="sh"><span class="gt">{{ t('contact.title') }}</span></h2>
        <p class="sec-desc">{{ t('contact.desc') }}</p>
      </div>

      <div class="ct-grid">

        <!-- ── LEFT: Links ───────────────────────── -->
        <div class="ct-left" v-motion-slide-visible-bottom>
          <div class="ct-card gc">
            <h3 class="ct-card__title">{{ t('contact.direct_title') }}</h3>

            <!-- Email copy row -->
            <div class="ct-email-row">
              <div class="ct-email-row__info">
                <span class="ct-email-row__label font-mono text-xs">{{ t('contact.email_label') }}</span>
                <span class="ct-email-row__value">{{ EMAIL }}</span>
              </div>
              <button
                class="btn-g ct-copy-btn"
                :class="{ 'ct-copy-btn--done': copied }"
                @click="copyEmail"
              >
                <component :is="copied ? Check : Copy" :size="14" />
                {{ copied ? t('contact.copied') : t('contact.copy') }}
              </button>
            </div>

            <div class="ct-divider" />

            <!-- Social links -->
            <div class="ct-socials">
              <a
                v-for="s in socials"
                :key="s.label"
                :href="s.href"
                target="_blank"
                rel="noopener noreferrer"
                class="ct-social"
              >
                <div class="ct-social__ico" :style="{ background: s.iconBg, borderColor: s.color + '35' }">
                  <component :is="s.icon" :size="17" :style="{ color: s.color }" />
                </div>
                <div class="ct-social__text">
                  <span class="ct-social__name">{{ s.label }}</span>
                  <span class="ct-social__handle">{{ s.handle }}</span>
                </div>
                <ExternalLink :size="13" class="ct-social__arrow" />
              </a>
            </div>

            <!-- Status pill -->
            <div class="ct-status">
              <span class="ct-status__dot" />
              <div>
                <p class="text-sm font-semibold" style="color:var(--text-1)">{{ t('contact.status_title') }}</p>
                <p class="text-xs mt-0.5" style="color:var(--text-3)">{{ t('contact.status_sub') }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- ── RIGHT: Form ───────────────────────── -->
        <div class="ct-right" v-motion-slide-visible-bottom>
          <div class="ct-card gc">
            <h3 class="ct-card__title">{{ t('contact.form_title') }}</h3>

            <form class="ct-form" @submit.prevent="submit" novalidate>
              <!-- Name -->
              <div class="ct-field">
                <label class="ct-label">{{ t('contact.form.name_label') }}</label>
                <div class="ct-input-wrap">
                  <User :size="14" class="ct-input-ico" />
                  <input
                    v-model="form.name"
                    type="text"
                    class="ct-input"
                    :class="{ 'ct-input--error': errors.name }"
                    :placeholder="t('contact.form.name_placeholder')"
                    @blur="touchField('name')"
                  />
                </div>
                <Transition name="err">
                  <span v-if="errors.name" class="ct-error">
                    <AlertCircle :size="11" /> {{ errors.name }}
                  </span>
                </Transition>
              </div>

              <!-- Email -->
              <div class="ct-field">
                <label class="ct-label">{{ t('contact.form.email_label') }}</label>
                <div class="ct-input-wrap">
                  <AtSign :size="14" class="ct-input-ico" />
                  <input
                    v-model="form.email"
                    type="email"
                    class="ct-input"
                    :class="{ 'ct-input--error': errors.email }"
                    :placeholder="t('contact.form.email_placeholder')"
                    @blur="touchField('email')"
                  />
                </div>
                <Transition name="err">
                  <span v-if="errors.email" class="ct-error">
                    <AlertCircle :size="11" /> {{ errors.email }}
                  </span>
                </Transition>
              </div>

              <!-- Subject -->
              <div class="ct-field">
                <label class="ct-label">
                  {{ t('contact.form.subject_label') }}
                  <span class="ct-optional">{{ t('contact.form.subject_optional') }}</span>
                </label>
                <div class="ct-input-wrap">
                  <MessageSquare :size="14" class="ct-input-ico" />
                  <input
                    v-model="form.subject"
                    type="text"
                    class="ct-input"
                    :placeholder="t('contact.form.subject_placeholder')"
                  />
                </div>
              </div>

              <!-- Message -->
              <div class="ct-field">
                <label class="ct-label">{{ t('contact.form.message_label') }}</label>
                <textarea
                  v-model="form.message"
                  class="ct-textarea"
                  :class="{ 'ct-input--error': errors.message }"
                  rows="4"
                  :placeholder="t('contact.form.message_placeholder')"
                  @blur="touchField('message')"
                />
                <Transition name="err">
                  <span v-if="errors.message" class="ct-error">
                    <AlertCircle :size="11" /> {{ errors.message }}
                  </span>
                </Transition>
              </div>

              <!-- Server error -->
              <Transition name="alert">
                <div v-if="serverError" class="ct-alert ct-alert--error">
                  <XCircle :size="15" style="flex-shrink:0" />
                  <span>{{ serverError }}</span>
                </div>
              </Transition>

              <!-- Success -->
              <Transition name="alert">
                <div v-if="sent" class="ct-alert ct-alert--success">
                  <CheckCircle :size="15" style="color:var(--accent-color);flex-shrink:0" />
                  <span>{{ t('contact.form.success') }}</span>
                </div>
              </Transition>

              <button type="submit" class="btn-p ct-submit" :disabled="loading || sent">
                <Loader2 v-if="loading" :size="15" class="animate-spin" />
                <CheckCircle v-else-if="sent" :size="15" />
                <Send        v-else            :size="15" />
                {{ loading ? t('contact.form.submitting') : sent ? t('contact.form.submitted') : t('contact.form.submit') }}
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>

    <!-- Footer -->
    <footer class="ct-footer">
      <div class="container-xl ct-footer__inner">
        <p class="font-mono text-xs" style="color:var(--text-3)">
          © 2026 {{ t('contact.footer') }}
        </p>
        <div class="ct-footer__dot">
          <span class="ct-footer__live" />
          <span class="font-mono text-xs" style="color:var(--text-3)">{{ t('contact.available') }}</span>
        </div>
      </div>
    </footer>
  </section>
</template>

<script setup lang="ts">
import {
  Copy, Check, ExternalLink,
  User, AtSign, MessageSquare, Send, CheckCircle, Loader2,
  Github, Phone, AlertCircle, XCircle,
} from 'lucide-vue-next'
import { Send as TgIcon } from 'lucide-vue-next'
import { useThemeStore } from '~/stores/useThemeStore'

const { t } = useI18n()
const { current: currentTheme } = storeToRefs(useThemeStore())
const isScream = computed(() => currentTheme.value === 'scream')

// ── Constants ────────────────────────────────────────────
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const EMAIL = 'shakirov.akhmed@gmail.com'

// ── Copy email ───────────────────────────────────────────
const copied = ref(false)
const copyEmail = async () => {
  try { await navigator.clipboard.writeText(EMAIL) }
  catch {
    const t = Object.assign(document.createElement('textarea'), { value: EMAIL })
    document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove()
  }
  copied.value = true
  setTimeout(() => { copied.value = false }, 2200)
}

// ── Form state ───────────────────────────────────────────
const loading     = ref(false)
const sent        = ref(false)
const serverError = ref('')
const touched     = reactive({ name: false, email: false, message: false })

const form = reactive({ name: '', email: '', subject: '', message: '' })

// ── Validation ───────────────────────────────────────────
const errors = computed(() => {
  const e: Record<string, string> = {}
  if (touched.name && form.name.trim().length < 2)
    e.name = t('contact.errors.name')
  if (touched.email && !EMAIL_REGEX.test(form.email.trim()))
    e.email = t('contact.errors.email')
  if (touched.message && form.message.trim().length < 10)
    e.message = t('contact.errors.message')
  return e
})

const touchField = (field: 'name' | 'email' | 'message') => {
  touched[field] = true
}

const isFormValid = () => {
  // touch all required fields to show errors
  touched.name = true
  touched.email = true
  touched.message = true
  return (
    form.name.trim().length >= 2 &&
    EMAIL_REGEX.test(form.email.trim()) &&
    form.message.trim().length >= 10
  )
}

// ── Submit ───────────────────────────────────────────────
const submit = async () => {
  serverError.value = ''
  if (!isFormValid()) return

  loading.value = true
  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: {
        name:    form.name.trim(),
        email:   form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      },
    })
    sent.value = true
    Object.assign(form, { name: '', email: '', subject: '', message: '' })
    Object.assign(touched, { name: false, email: false, message: false })
    setTimeout(() => { sent.value = false }, 8000)
  } catch (err: unknown) {
    const fetchErr = err as { data?: { message?: string } }
    serverError.value =
      fetchErr?.data?.message ?? t('contact.errors.server')
    setTimeout(() => { serverError.value = '' }, 6000)
  } finally {
    loading.value = false
  }
}

const screamSocials = [
  { color: '#dc2626', iconBg: 'rgba(220,38,38,.14)' },
  { color: '#b91c1c', iconBg: 'rgba(185,28,28,.14)' },
  { color: '#991b1b', iconBg: 'rgba(153,27,27,.14)' },
]

const socials = computed(() => [
  {
    label:   'GitHub',
    handle:  'Akhmed-Shakirov',
    href:    'https://github.com/Akhmed-Shakirov',
    icon:    Github,
    color:   isScream.value ? screamSocials[0].color  : '#f59e0b',
    iconBg:  isScream.value ? screamSocials[0].iconBg : 'rgba(245,158,11,.1)',
  },
  {
    label:   'Telegram',
    handle:  '@Akhmed_Shakirov',
    href:    'https://t.me/Akhmed_Shakirov',
    icon:    TgIcon,
    color:   isScream.value ? screamSocials[1].color  : '#2dd4bf',
    iconBg:  isScream.value ? screamSocials[1].iconBg : 'rgba(45,212,191,.1)',
  },
  {
    label:   'Phone',
    handle:  '+7 708 772 13 87',
    href:    'tel:+77087721387',
    icon:    Phone,
    color:   isScream.value ? screamSocials[2].color  : '#a78bfa',
    iconBg:  isScream.value ? screamSocials[2].iconBg : 'rgba(167,139,250,.1)',
  },
])
</script>

<style scoped lang="scss">
.sec-head { text-align:center; margin-bottom:72px; }
.sec-desc { font-size:16px; color:var(--text-2); max-width:500px; margin:0 auto; }

.ct-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  align-items: start;

  @media (min-width: 768px) { grid-template-columns: 1fr 1fr; }
}

.ct-card {
  padding: 20px;
  height: 100%;

  @media (min-width: 480px) { padding: 24px; }
  @media (min-width: 768px) { padding: 28px; }
}
.ct-card__title {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-1);
  margin-bottom: 22px;
}

/* Email row */
.ct-email-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 12px;
  background: rgba(255,255,255,.03);
  border: 1px solid var(--border);
  flex-wrap: wrap;
  margin-bottom: 20px;
}
.ct-email-row__label {
  display: block;
  color: var(--text-3);
  margin-bottom: 3px;
}
.ct-email-row__value {
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  color: var(--text-1);
  word-break: break-all;

  @media (min-width: 480px) { font-size: 13px; }
}
.ct-copy-btn {
  font-size: 12px;
  padding: 8px 16px;
  flex-shrink: 0;

  &--done {
    color: var(--accent-color) !important;
    border-color: rgba(var(--accent-rgb), .55) !important;
    background: rgba(var(--accent-rgb), .08) !important;
  }
}

.ct-divider {
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.07), transparent);
  margin-bottom: 20px;
}

/* Socials */
.ct-socials { display:flex; flex-direction:column; gap:10px; margin-bottom:22px; }
.ct-social {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 14px;
  border-radius: 12px;
  background: rgba(255,255,255,.025);
  border: 1px solid var(--border);
  text-decoration: none;
  transition: background .25s, border-color .25s, transform .25s;

  &:hover {
    background: rgba(255,255,255,.05);
    border-color: rgba(var(--accent-rgb), .3);
    transform: translateX(4px);

    .ct-social__arrow { opacity: .7; }
  }
}
.ct-social__ico {
  width: 38px; height: 38px;
  border-radius: 10px;
  border: 1px solid transparent;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.ct-social__text { flex: 1; min-width: 0; }
.ct-social__name   { display:block; font-size:13px; font-weight:600; color:var(--text-1); }
.ct-social__handle { display:block; font-size:11px; color:var(--text-3); font-family:'JetBrains Mono',monospace; margin-top:1px; }
.ct-social__arrow  { color: var(--text-3); opacity:.3; transition: opacity .25s; flex-shrink:0; }

/* Status */
.ct-status {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 12px;
  background: rgba(var(--accent-rgb), .05);
  border: 1px solid rgba(var(--accent-rgb), .18);
}
.ct-status__dot {
  width: 10px; height: 10px;
  border-radius: 50%;
  background: var(--accent-color);
  box-shadow: 0 0 10px rgba(var(--accent-rgb), .9);
  animation: pulse 2s cubic-bezier(.4,0,.6,1) infinite;
  flex-shrink: 0;
}

/* Form */
.ct-form { display:flex; flex-direction:column; gap:16px; }
.ct-field { display:flex; flex-direction:column; gap:6px; }
.ct-label { font-size:11px; font-family:'JetBrains Mono',monospace; color:var(--text-3); }
.ct-input-wrap { position:relative; }
.ct-input-ico  {
  position: absolute;
  left: 14px; top: 50%;
  transform: translateY(-50%);
  color: var(--text-3);
}
.ct-input {
  width: 100%;
  padding: 11px 14px 11px 38px;
  background: rgba(255,255,255,.04);
  border: 1px solid var(--border);
  border-radius: 10px;
  color: var(--text-1);
  font-size: 14px;
  outline: none;
  transition: border-color .25s, background .25s, box-shadow .25s;

  &::placeholder { color: var(--text-3); }
  &:focus {
    background: rgba(255,255,255,.06);
    border-color: rgba(var(--accent-rgb), .5);
    box-shadow: 0 0 0 3px rgba(var(--accent-rgb), .1);
  }
}
.ct-textarea {
  width: 100%;
  padding: 11px 14px;
  background: rgba(255,255,255,.04);
  border: 1px solid var(--border);
  border-radius: 10px;
  color: var(--text-1);
  font-size: 14px;
  outline: none;
  resize: none;
  transition: border-color .25s, background .25s, box-shadow .25s;
  font-family: inherit;

  &::placeholder { color: var(--text-3); }
  &:focus {
    background: rgba(255,255,255,.06);
    border-color: rgba(var(--accent-rgb), .5);
    box-shadow: 0 0 0 3px rgba(var(--accent-rgb), .1);
  }
}

.ct-optional { color: var(--text-3); font-size: 10px; }

.ct-error {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  color: #f87171;
  padding-top: 4px;
  font-family: 'JetBrains Mono', monospace;
}

.ct-input--error {
  border-color: rgba(248, 113, 113, 0.6) !important;
  box-shadow: 0 0 0 3px rgba(248, 113, 113, 0.08) !important;
}

.ct-alert {
  display: flex; align-items: center; gap: 10px;
  padding: 12px 14px;
  border-radius: 10px;
  font-size: 13px;

  &--success {
    background: rgba(var(--accent-rgb), .05);
    border: 1px solid rgba(var(--accent-rgb), .2);
    color: var(--accent-color);
  }

  &--error {
    background: rgba(248,113,113,.05);
    border: 1px solid rgba(248,113,113,.25);
    color: #f87171;
  }
}

/* err transition */
.err-enter-active, .err-leave-active { transition: all .2s ease; }
.err-enter-from, .err-leave-to       { opacity: 0; transform: translateY(-4px); }

.ct-submit { width: 100%; justify-content: center; }

/* Footer */
.ct-footer {
  margin-top: 96px;
  border-top: 1px solid rgba(255,255,255,.05);
  padding: 24px 0;
}
.ct-footer__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  text-align: center;

  @media (min-width: 640px) {
    flex-direction: row;
    justify-content: space-between;
    text-align: left;
  }
}
.ct-footer__dot {
  display: flex;
  align-items: center;
  gap: 8px;
}
.ct-footer__live {
  width: 6px; height: 6px;
  border-radius: 50%;
  background: var(--accent-color);
  box-shadow: 0 0 8px rgba(var(--accent-rgb), .9);
  animation: pulse 2s cubic-bezier(.4,0,.6,1) infinite;
}

/* Transitions */
.alert-enter-active, .alert-leave-active { transition: all .35s ease; }
.alert-enter-from, .alert-leave-to       { opacity:0; transform:translateY(-8px); }
</style>
