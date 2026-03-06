<template>
  <header class="nav" :class="{ 'nav--scrolled': scrolled }">
    <div class="nav__inner">

      <!-- Logo -->
      <a href="#hero" class="nav__logo" @click.prevent="go('#hero')">
        <span class="nav__logo-mark">АШ</span>
        <span class="nav__logo-dot" />
      </a>

      <!-- Links — desktop -->
      <nav class="nav__links">
        <a
          v-for="l in links"
          :key="l.id"
          :href="l.href"
          class="nav__link"
          :class="{ 'nav__link--on': active === l.id }"
          @click.prevent="go(l.href)"
        >{{ l.label }}</a>
      </nav>

      <!-- Lang switcher — desktop -->
      <div class="nav__lang">
        <button
          v-for="loc in locales"
          :key="loc.code"
          class="nav__lang-btn"
          :class="{ 'nav__lang-btn--active': locale === loc.code }"
          @click="setLocale(loc.code as 'ru' | 'kk' | 'en')"
        >{{ loc.short }}</button>
      </div>

      <!-- CTA -->
      <a href="#contact" class="btn-p nav__cta" @click.prevent="go('#contact')">
        <Mail :size="14" />
        {{ t('nav.hire') }}
      </a>

      <!-- Burger -->
      <button class="nav__burger" :aria-expanded="open" @click="open = !open">
        <Menu v-if="!open" :size="20" />
        <X    v-else       :size="20" />
      </button>
    </div>

    <!-- Mobile menu -->
    <Transition name="mob">
      <div v-if="open" class="nav__mob">
        <a
          v-for="l in links"
          :key="l.id"
          :href="l.href"
          class="nav__mob-link"
          @click.prevent="go(l.href); open = false"
        >{{ l.label }}</a>

        <!-- Lang switcher — mobile -->
        <div class="nav__lang nav__lang--mob">
          <button
            v-for="loc in locales"
            :key="loc.code"
            class="nav__lang-btn"
            :class="{ 'nav__lang-btn--active': locale === loc.code }"
            @click="setLocale(loc.code as 'ru' | 'kk' | 'en'); open = false"
          >{{ loc.short }}</button>
        </div>

        <a href="#contact" class="btn-p mt-2 text-sm" @click.prevent="go('#contact'); open = false">
          <Mail :size="14" /> {{ t('nav.hire') }}
        </a>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
import { Mail, Menu, X } from 'lucide-vue-next'

const { t, locale, setLocale } = useI18n()

const scrolled = ref(false)
const open     = ref(false)
const active   = ref('hero')

const locales = [
  { code: 'ru', short: 'RU' },
  { code: 'kk', short: 'KZ' },
  { code: 'en', short: 'EN' },
]

const links = computed(() => [
  { id: 'hero',       href: '#hero',       label: t('nav.home')       },
  { id: 'experience', href: '#experience', label: t('nav.experience') },
  { id: 'skills',     href: '#skills',     label: t('nav.skills')     },
  { id: 'contact',    href: '#contact',    label: t('nav.contact')    },
])

const go = (href: string) => {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const onScroll = () => {
  scrolled.value = window.scrollY > 48
  const ids = [...links.value].reverse().map(l => l.id)
  for (const id of ids) {
    const el = document.getElementById(id)
    if (el && window.scrollY >= el.offsetTop - 130) { active.value = id; break }
  }
}

onMounted(()  => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped lang="scss">
.nav {
  position: fixed;
  inset: 0 0 auto;
  z-index: 100;
  padding: 22px 0;
  transition: padding .4s ease, background .4s ease, border-color .4s ease;
}

.nav--scrolled {
  padding: 12px 0;
  background: rgba(5,5,5,.82);
  backdrop-filter: blur(22px);
  -webkit-backdrop-filter: blur(22px);
  border-bottom: 1px solid rgba(255,255,255,.06);
}

.nav__inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  gap: 24px;
}

/* Logo */
.nav__logo {
  display: flex;
  align-items: center;
  gap: 6px;
  text-decoration: none;
  flex-shrink: 0;
}
.nav__logo-mark {
  font-family: 'JetBrains Mono', monospace;
  font-weight: 700;
  font-size: 15px;
  background: linear-gradient(135deg, var(--purple), var(--accent-color));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.nav__logo-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent-color);
  box-shadow: 0 0 6px rgba(var(--accent-rgb), .9);
  animation: pulse 2s cubic-bezier(.4,0,.6,1) infinite;
}

/* Links */
.nav__links {
  display: none;
  align-items: center;
  gap: 28px;
  flex: 1;
  justify-content: center;

  @media (min-width: 768px) { display: flex; }
}

.nav__link {
  font-size: 13px;
  font-weight: 500;
  color: rgba(241,245,249,.45);
  text-decoration: none;
  position: relative;
  transition: color .25s;

  &::after {
    content: '';
    position: absolute;
    bottom: -3px;
    left: 0;
    width: 0;
    height: 1px;
    background: linear-gradient(90deg, var(--purple), var(--accent-color));
    transition: width .3s ease;
  }
  &:hover,
  &--on {
    color: rgba(241,245,249,1);
    &::after { width: 100%; }
  }
}

/* Lang switcher */
.nav__lang {
  display: none;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
  background: rgba(255,255,255,.04);
  border: 1px solid rgba(255,255,255,.08);
  border-radius: 8px;
  padding: 3px;

  @media (min-width: 768px) { display: flex; }

  &--mob {
    display: flex;
    width: fit-content;
    margin: 8px 0;
  }
}
.nav__lang-btn {
  padding: 4px 9px;
  border-radius: 5px;
  font-size: 11px;
  font-family: 'JetBrains Mono', monospace;
  font-weight: 600;
  letter-spacing: .06em;
  color: rgba(241,245,249,.4);
  background: none;
  border: none;
  cursor: pointer;
  transition: background .2s, color .2s;

  &:hover { color: rgba(241,245,249,.8); }

  &--active {
    background: linear-gradient(135deg, rgba(var(--accent-rgb),.25), rgba(var(--accent-rgb),.12));
    color: #fff;
    border: 1px solid rgba(var(--accent-rgb),.3);
  }
}

/* CTA */
.nav__cta {
  font-size: 13px;
  padding: 9px 20px;
  display: none;
  text-decoration: none;
  flex-shrink: 0;

  @media (min-width: 768px) { display: inline-flex; }
}

/* Burger */
.nav__burger {
  margin-left: auto;
  color: rgba(241,245,249,.65);
  cursor: pointer;
  background: none;
  border: none;
  transition: color .2s;

  &:hover { color: #fff; }

  @media (min-width: 768px) { display: none; }
}

/* Mobile menu */
.nav__mob {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px 24px 20px;
  background: rgba(5,5,5,.95);
  border-top: 1px solid rgba(255,255,255,.06);
}
.nav__mob-link {
  padding: 12px 0;
  font-size: 15px;
  color: rgba(241,245,249,.6);
  text-decoration: none;
  border-bottom: 1px solid rgba(255,255,255,.05);
  transition: color .2s;

  &:hover { color: #fff; }
}

/* Transition */
.mob-enter-active, .mob-leave-active { transition: all .3s ease; }
.mob-enter-from,  .mob-leave-to      { opacity:0; transform:translateY(-10px); }
</style>
