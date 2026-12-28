<script setup lang="ts">
import Tag from "../../../components/Tag.vue";
import Button from "../../../components/Button.vue";
import { t } from "../../../i18n/utils/translate";
import Link from "../../../components/Link.vue";
import { projectId } from "../../../composables/useRouteObserver";
import { ref, watch } from "vue";

import type { ProjectContent } from "../../../content/types";

const { content } = defineProps<{
  content: ProjectContent;
}>();

const animationKey = ref(0);

// Force animation restart when projectId changes
watch(projectId, () => {
  animationKey.value++;
});
</script>

<template>
  <div class="project-hero grid">
    <div class="project-hero-top">
      <div class="project-hero-title-wrapper">
        <div class="project-hero-title-row" :style="{ '--title-length': content.title.length }">
          <div v-if="content.logo" class="project-hero-logo-container">
            <img :src="content.logo" :alt="content.title" class="project-hero-logo" />
          </div>
          <h1 class="project-hero-title" :key="animationKey">
            {{ content.title }}
          </h1>
        </div>
      </div>
      <div class="project-hero-tags">
        <Tag v-for="tag in content.tags" :key="tag" :variant="tag" />
      </div>
    </div>
    <p class="project-hero-description" v-html="content.description"></p>
    <div class="project-hero-buttons">
      <Link v-if="content.live" :href="content.live" external class="project-hero-button" data-cursor="arrow-external">
        <Button renderAs="div" variant="accent" class="children-unclickable" data-hoversound="hover">{{
          t("live-view")
        }}</Button>
      </Link>
      <Link
        v-if="content.source"
        :href="content.source"
        external
        class="project-hero-button"
        data-cursor="arrow-external"
      >
        <Button renderAs="div" variant="border" class="children-unclickable" data-hoversound="hover">{{
          t("source-code")
        }}</Button>
      </Link>
    </div>
  </div>
</template>

<style scoped lang="scss">
.project-hero {
  padding: 0 var(--space-outer);
  padding-bottom: 48px;
  padding-top: calc(var(--height-header) + 24px);

  @include mixins.mq("md") {
    padding-bottom: 64px;
  }

  &-button {
    flex: 0.5;

    @include mixins.mq("md") {
      width: fit-content;
    }
  }

  &-buttons {
    grid-row: 3;
    grid-column: 1 / 13;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-sm);
    margin-top: var(--space-md);
    width: 100%;
    grid-column: 1 / 13;

    @include mixins.mq("md") {
      gap: var(--space-md);
      width: fit-content;
      grid-column: 1 / 6;
      grid-row: 2;
      margin-top: 0;
    }

    @include mixins.mq("lg") {
      grid-column: 2 / 6;
    }
  }

  &-video {
    grid-column: 1 / span 12;
    align-self: center;

    @include mixins.mq("md") {
      grid-column: 1 / 8;
    }

    @include mixins.mq("lg") {
      grid-column: 2 / 8;
    }
  }

  &-tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-sm);
  }

  // Title and logo share one font-size: it shrinks with the title length so the name
  // stays on one line, down to a floor where long names wrap instead of being cut off.
  &-title-row {
    --title-max: var(--font-size-title-lg);
    --logo-size: 38px;
    display: flex;
    align-items: flex-start;
    gap: var(--space-xs);
    font-size: clamp(
      34px,
      calc((100cqi - var(--logo-size) - var(--space-sm)) / (var(--title-length) * 0.61)),
      var(--title-max)
    );
    line-height: var(--line-height-title);
    padding-bottom: 0.14em; // room for descenders (g, y)

    @include mixins.mq("md") {
      --title-max: var(--font-size-title-xl);
      --logo-size: 50px;
      gap: var(--space-sm);
    }
  }

  &-logo-container {
    --logo-fit: min(var(--logo-size), 1lh); // never taller than the title line
    width: var(--logo-fit);
    height: var(--logo-fit);
    margin-top: calc((1lh - var(--logo-fit)) / 2); // centred on the first line
    border-radius: 10px;
    overflow: hidden;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #ffffff;
    border: 1.5px solid color-mix(in srgb, var(--color-text-400) 18%, transparent);
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.12);
    animation: project-hero-logo-visible 0.5s var(--ease-smooth);

    @include mixins.mq("md") {
      border-radius: 13px;
    }
  }

  @keyframes project-hero-logo-visible {
    from {
      opacity: 0;
      transform: scale(0.8);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  &-logo {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &-title {
    font-size: inherit;
    color: var(--color-text-400);
    line-height: inherit;
    transform: translateY(0%);
    animation: project-hero-title-visible 0.5s var(--ease-smooth);

    @keyframes project-hero-title-visible {
      from {
        transform: translateY(100%);
      }
      to {
        transform: translateY(0);
      }
    }

    &-wrapper {
      container-type: inline-size;
      clip-path: inset(0 -16px -8px); // masks the title reveal without cutting the logo shadow
    }
  }

  &-description {
    color: var(--color-text-400);
    line-height: var(--line-height-copy);
    grid-column: 1 / 13;
    align-self: center;

    @include mixins.mq("md") {
      grid-row: 1;
      grid-column: 6 / 12;
    }

    @include mixins.mq("lg") {
      grid-row: 1;
      grid-column: 7 / 12;
    }

    @include mixins.mq("xl") {
      grid-row: 1;
      grid-column: 7 / 11;
    }
  }

  &-top {
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
    grid-row: 1;
    align-self: top;
    grid-column: 1 / 13;

    @include mixins.mq("md") {
      grid-column: 1 / 6;
    }

    @include mixins.mq("lg") {
      grid-column: 2 / 6;
    }
  }
}
</style>
