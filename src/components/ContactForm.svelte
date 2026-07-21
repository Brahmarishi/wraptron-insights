<script lang="ts">
  import Send from 'lucide-svelte/icons/send';
  import LoaderCircle from 'lucide-svelte/icons/loader-circle';
  import CircleCheck from 'lucide-svelte/icons/circle-check';
  import CircleAlert from 'lucide-svelte/icons/circle-alert';

  type Status = 'idle' | 'loading' | 'success' | 'error';

  let name = $state('');
  let email = $state('');
  let message = $state('');
  let status = $state<Status>('idle');
  let errorMessage = $state('');

  function validate(): string | null {
    if (!name.trim()) return 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return 'Please enter a valid email.';
    }
    if (!message.trim() || message.trim().length < 10) {
      return 'Tell us a bit more — a short note on what you need helps.';
    }
    return null;
  }

  async function handleSubmit(event: Event) {
    event.preventDefault();
    const validationError = validate();
    if (validationError) {
      status = 'error';
      errorMessage = validationError;
      return;
    }

    status = 'loading';
    errorMessage = '';

    try {
      // Client-side mock submit — swap for API/email provider when ready
      await new Promise((resolve) => setTimeout(resolve, 900));
      if (Math.random() < 0.02) throw new Error('network');
      status = 'success';
      name = '';
      email = '';
      message = '';
    } catch {
      status = 'error';
      errorMessage = "That didn't send — check your email and try again.";
    }
  }
</script>

{#if status === 'success'}
  <div
    class="rounded-DEFAULT border border-success/30 bg-neutral-50 p-6"
    role="status"
    aria-live="polite"
  >
    <div class="flex items-start gap-3 text-success">
      <CircleCheck class="mt-0.5 size-6 shrink-0" aria-hidden="true" />
      <div>
        <p class="font-heading text-lg font-semibold text-primary">Message received.</p>
        <p class="mt-1 text-base text-text-muted">
          We’ll reply within one business day. Prefer a live conversation?
          <a href="/book" class="font-semibold text-secondary underline-offset-2 hover:underline">Book a discovery call</a>.
        </p>
      </div>
    </div>
  </div>
{:else}
  <form class="space-y-5" onsubmit={handleSubmit} novalidate>
    <div>
      <label for="contact-name" class="mb-1.5 block text-sm font-semibold text-primary">Name</label>
      <input
        id="contact-name"
        name="name"
        type="text"
        autocomplete="name"
        required
        bind:value={name}
        class="w-full rounded-DEFAULT border border-neutral-200 bg-surface px-3 py-2.5 text-base text-text transition-colors duration-150 focus:border-accent"
        disabled={status === 'loading'}
      />
    </div>
    <div>
      <label for="contact-email" class="mb-1.5 block text-sm font-semibold text-primary">Email</label>
      <input
        id="contact-email"
        name="email"
        type="email"
        autocomplete="email"
        required
        bind:value={email}
        class="w-full rounded-DEFAULT border border-neutral-200 bg-surface px-3 py-2.5 text-base text-text transition-colors duration-150 focus:border-accent"
        disabled={status === 'loading'}
      />
    </div>
    <div>
      <label for="contact-message" class="mb-1.5 block text-sm font-semibold text-primary">Message</label>
      <textarea
        id="contact-message"
        name="message"
        rows="5"
        required
        bind:value={message}
        class="w-full rounded-DEFAULT border border-neutral-200 bg-surface px-3 py-2.5 text-base text-text transition-colors duration-150 focus:border-accent"
        disabled={status === 'loading'}
      ></textarea>
    </div>

    {#if status === 'error'}
      <p class="flex items-center gap-2 text-sm text-error" role="alert" aria-live="assertive">
        <CircleAlert class="size-4 shrink-0" aria-hidden="true" />
        {errorMessage}
      </p>
    {/if}

    <button
      type="submit"
      class="inline-flex items-center justify-center gap-2 rounded-DEFAULT bg-accent px-5 py-3 text-base font-semibold text-primary transition-colors duration-150 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-70"
      disabled={status === 'loading'}
    >
      {#if status === 'loading'}
        <LoaderCircle class="size-5 animate-spin motion-reduce:animate-none" aria-hidden="true" />
        Sending…
      {:else}
        <Send class="size-5" aria-hidden="true" />
        Send message
      {/if}
    </button>
  </form>
{/if}
