/* 
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'primary': '#2457D6',
        'on-primary': '#FFFFFF',
        'primary-hover': '#1D48B5',
        'primary-light': '#EFF4FF',
        'on-primary-light': '#172B4D',
        'deep-navy': '#172B4D',
        'on-deep-navy': '#FFFFFF',
        'accent-teal': '#19B88A',
        'on-accent-teal': '#002116',
        'accent-teal-light': '#F4FFF7',
        'on-accent-teal-light': '#00513B',
        'soft-blue': '#70A5FF',
        'background': '#F8FAFC',
        'on-background': '#1E293B',
        'surface': '#FFFFFF',
        'on-surface': '#1E293B',
        'surface-subtle': '#F1F5F9',
        'on-surface-muted': '#64748B',
        'border': '#E2E8F0',
        'border-strong': '#CBD5E1',
        'success': '#16A34A',
        'success-light': '#F0FDF4',
        'on-success-light': '#166534',
        'warning': '#F59E0B',
        'warning-light': '#FFFBEB',
        'on-warning-light': '#92400E',
        'error': '#DC2626',
        'error-light': '#FEF2F2',
        'on-error-light': '#991B1B',
        'info': '#2457D6',
        'info-light': '#EFF4FF',
        'on-info-light': '#172B4D',
      },
      borderRadius: {
        'sm': '4px',
        'DEFAULT': '8px',
        'input': '10px',
        'md': '12px',
        'lg': '16px',
        'full': '9999px',
      },
      spacing: {
        'space-1': '4px',
        'space-2': '8px',
        'space-3': '12px',
        'space-4': '16px',
        'space-5': '20px',
        'space-6': '24px',
        'space-8': '32px',
        'space-10': '40px',
        'space-12': '48px',
        'space-16': '64px',
      }
      fontSize: {
        'display-lg': ['36px', { lineHeight: '44px', letterSpacing: '-0.75px', fontWeight: '700' }],
        'display-lg-mobile': ['28px', { lineHeight: '36px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'headline-lg': ['28px', { lineHeight: '36px', letterSpacing: '-0.5px', fontWeight: '600' }],
        'headline-md': ['24px', { lineHeight: '32px', letterSpacing: '-0.35px', fontWeight: '600' }],
        'headline-sm': ['20px', { lineHeight: '28px', letterSpacing: '-0.25px', fontWeight: '600' }],
        'title-md': ['16px', { lineHeight: '24px', letterSpacing: '-0.15px', fontWeight: '600' }],
        'body-lg': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '400' }],
        'body-sm': ['13px', { lineHeight: '18px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '500' }],
        'label-md': ['12px', { lineHeight: '16px', letterSpacing: '0.1px', fontWeight: '500' }],
        'label-sm': ['11px', { lineHeight: '14px', letterSpacing: '0.25px', fontWeight: '600' }],
      },
      transitionDuration: {
        'state-change': '120ms',
        'surface-enter': '200ms',
        'surface-exit': '150ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'surface-enter': '0ms',
        'surface-exit': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
        'surface-exit': 'cubic-bezier(0.3, 0, 1, 1)',
      },
    },
  },
};
<body class="bg-background text-on-background font-body p-space-8">
  <div class="max-w-4xl mx-auto flex flex-col gap-space-8"
      <section class="bg-surface border border-border rounded-md p-space-6 flex flex-col gap-space-5">
        <div class="grid grid-cols-3 gap-space-4 items-center justify-items-center py-space-8 bg-background rounded border border-border">
          <!-- Standalone Symbol -->
          <div class="flex flex-col items-center gap-space-2">
            <svg width="48" height="48" viewBox="0 0 36 36" fill="none" aria-label="Clockit standalone symbol">
              <path d="M27.2 10.6C25.1 7.8 21.8 6 18 6C11.3726 6 6 11.3726 6 18C6 24.6274 11.3726 30 18 30C21.8 30 25.1 28.2 27.2 25.4L22.9 22.2C21.7 23.7 20 24.7 18 24.7C14.3 24.7 11.3 21.7 11.3 18C11.3 14.3 14.3 11.3 18 11.3C20 11.3 21.7 12.3 22.9 13.8L27.2 10.6Z" fill="#2457D6"></path>
              <path d="M18 12.8V18L22.2 20.4" stroke="#172B4D" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path>
              <circle cx="18" cy="18" r="1.8" fill="#19B88A"></circle>
            </svg>
            <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface-muted">Symbol</span>
          </div>

          <!-- Application Icon -->
          <div class="flex flex-col items-center gap-space-2">
            <div class="w-12 h-12 rounded-md bg-primary flex items-center justify-center shadow-sm">
              <svg width="30" height="30" viewBox="0 0 36 36" fill="none" aria-label="Clockit application icon">
                <path d="M27.2 10.6C25.1 7.8 21.8 6 18 6C11.3726 6 6 11.3726 6 18C6 24.6274 11.3726 30 18 30C21.8 30 25.1 28.2 27.2 25.4L22.9 22.2C21.7 23.7 20 24.7 18 24.7C14.3 24.7 11.3 21.7 11.3 18C11.3 14.3 14.3 11.3 18 11.3C20 11.3 21.7 12.3 22.9 13.8L27.2 10.6Z" fill="#FFFFFF"></path>
                <path d="M18 12.8V18L22.2 20.4" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path>
                <circle cx="18" cy="18" r="1.8" fill="#19B88A"></circle>
              </svg>
            </div>
            <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface-muted">App Icon</span>
          </div>

          <!-- Monochrome Variation -->
          <div class="flex flex-col items-center gap-space-2">
            <svg width="48" height="48" viewBox="0 0 36 36" fill="none" aria-label="Clockit monochrome symbol">
              <path d="M27.2 10.6C25.1 7.8 21.8 6 18 6C11.3726 6 6 11.3726 6 18C6 24.6274 11.3726 30 18 30C21.8 30 25.1 28.2 27.2 25.4L22.9 22.2C21.7 23.7 20 24.7 18 24.7C14.3 24.7 11.3 21.7 11.3 18C11.3 14.3 14.3 11.3 18 11.3C20 11.3 21.7 12.3 22.9 13.8L27.2 10.6Z" fill="#1E293B"></path>
              <path d="M18 12.8V18L22.2 20.4" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path>
              <circle cx="18" cy="18" r="1.8" fill="#1E293B"></circle>
            </svg>
            <span data-design-text-token="label-md" class="font-label text-label-md text-on-surface-muted">Monochrome</span>
          </div>
        </div>
        <div class="flex items-center justify-between pt-space-2">
          <div class="inline-flex items-center gap-space-2">
            <svg width="20" height="20" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <path d="M27.2 10.6C25.1 7.8 21.8 6 18 6C11.3726 6 6 11.3726 6 18C6 24.6274 11.3726 30 18 30C21.8 30 25.1 28.2 27.2 25.4L22.9 22.2C21.7 23.7 20 24.7 18 24.7C14.3 24.7 11.3 21.7 11.3 18C11.3 14.3 14.3 11.3 18 11.3C20 11.3 21.7 12.3 22.9 13.8L27.2 10.6Z" fill="#1E293B"></path>
              <path d="M18 12.8V18L22.2 20.4" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path>
              <circle cx="18" cy="18" r="1.8" fill="#1E293B"></circle>
            </svg>
            <span class="font-display text-title-md text-on-surface lowercase font-bold">clockit</span>
          </div>
          <span data-design-text-token="body-sm" class="font-body text-body-sm text-on-surface-muted">Monochrome lockup (20px)</span>
        </div>
      </section>
    </div>
  </div>


</body></html> */