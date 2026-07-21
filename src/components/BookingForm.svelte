<script lang="ts">
  import Calendar from 'lucide-svelte/icons/calendar';
  import LoaderCircle from 'lucide-svelte/icons/loader-circle';
  import CircleCheck from 'lucide-svelte/icons/circle-check';
  import CircleAlert from 'lucide-svelte/icons/circle-alert';

  type Status = 'idle' | 'loading' | 'success' | 'error';

  let name = $state('');
  let email = $state('');
  let company = $state('');
  let brief = $state('');
  let preferredTime = $state('');
  let status = $state<Status>('idle');
  let errorMessage = $state('');

  function validate(): string | null {
    if (!name.trim()) return 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return 'Please enter a valid email.';
    }
    if (!brief.trim() || brief.trim().length < 20) {
      return 'Add a short project brief so we can prepare for the call.';
    }
    if (!preferredTime.trim()) return 'Share a preferred time window for the call.';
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
      // Placeholder for Calendly/Cal.com swap — mock success for static site
      await new Promise((resolve) => setTimeout(resolve, 1000));
      if (Math.random() < 0.02) throw new Error('network');
      status = 'success';
      name = '';
      email = '';
      company = '';
      brief = '';
      preferredTime = '';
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
        <p class="font-heading text-lg font-semibold text-primary">Request received.</p>
        <p class="mt-1 text-base text-text-muted">
          We’ll confirm a 30-minute discovery slot within one business day and come prepared with
          questions on scope, timeline, and fit.
        </p>
      </div>
    </div>
  </div>
{:else}
  <form class="space-y-5" onsubmit={handleSubmit} novalidate>
    <div class="grid gap-5 md:grid-cols-2">
      <div>
        <label for="book-name" class="mb-1.5 block text-sm font-semibold text-primary">Name</label>
        <input
          id="book-name"
          name="name"
          type="text"
          autocomplete="name"
          required
          bind:value={name}
          class="w-full rounded-DEFAULT border border-neutral-200 bg-surface px-3 py-2.5 text-base text-text focus:border-accent"
          disabled={status === 'loading'}
        />
      </div>
      <div>
        <label for="book-email" class="mb-1.5 block text-sm font-semibold text-primary">Email</label>
        <input
          id="book-email"
          name="email"
          type="email"
          autocomplete="email"
          required
          bind:value={email}
          class="w-full rounded-DEFAULT border border-neutral-200 bg-surface px-3 py-2.5 text-base text-text focus:border-accent"
          disabled={status === 'loading'}
        />
      </div>
    </div>

    <div>
      <label for="book-company" class="mb-1.5 block text-sm font-semibold text-primary">
        Company <span class="font-normal text-text-muted">(optional)</span>
      </label>
      <input
        id="book-company"
        name="company"
        type="text"
        autocomplete="organization"
        bind:value={company}
        class="w-full rounded-DEFAULT border border-neutral-200 bg-surface px-3 py-2.5 text-base text-text focus:border-accent"
        disabled={status === 'loading'}
      />
    </div>

    <div>
      <label for="book-brief" class="mb-1.5 block text-sm font-semibold text-primary">Project brief</label>
      <textarea
        id="book-brief"
        name="brief"
        rows="4"
        required
        placeholder="What are you building, and what outcome matters most in the next 90 days?"
        bind:value={brief}
        class="w-full rounded-DEFAULT border border-neutral-200 bg-surface px-3 py-2.5 text-base text-text focus:border-accent"
        disabled={status === 'loading'}
      ></textarea>
    </div>

    <div>
      <label for="book-time" class="mb-1.5 block text-sm font-semibold text-primary">Preferred time</label>
      <input
        id="book-time"
        name="preferredTime"
        type="text"
        required
        placeholder="e.g. Tue–Thu mornings IST, or share your timezone"
        bind:value={preferredTime}
        class="w-full rounded-DEFAULT border border-neutral-200 bg-surface px-3 py-2.5 text-base text-text focus:border-accent"
        disabled={status === 'loading'}
      />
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
        Submitting…
      {:else}
        <Calendar class="size-5" aria-hidden="true" />
        Request discovery call
      {/if}
    </button>
  </form>
{/if}
