import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UpperCasePipe } from '@angular/common';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    FormsModule,
    UpperCasePipe
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {

  // =====================================================
  // LOGIN / SCREEN
  // =====================================================

  showBuilder = false;

  loginEmail = '';
  loginPassword = '';

  // =====================================================
  // BUILDER DATA
  // =====================================================

  builderName = '';
  role = 'AI Builder';
  stack = '';
  vibe = 'Ship Fast';

  // Selected photo as browser data URL
  photoUrl = '';

  // Current card theme
  cardTheme = 'sunset';

  // Every visitor gets a newly generated Builder ID
  builderId = this.createBuilderId();


  // =====================================================
  // THEME
  // =====================================================

  selectTheme(theme: string): void {
    this.cardTheme = theme;
  }


  // =====================================================
  // BUILDER ARCHETYPE
  // =====================================================

  get builderTitle(): string {

    const titles: Record<string, string> = {

      'AI Builder': 'THE EXPERIMENTER',

      'Product Builder': 'THE SHIPPER',

      'Designer': 'THE VISIONARY',

      'Founder': 'THE FOUNDER',

      'Developer': 'THE ENGINEER',

      'Researcher': 'THE EXPLORER',

      'Open Source': 'THE CONTRIBUTOR',

      'Creative Technologist': 'THE ARTIFICER',
    };

    return titles[this.role] || 'THE BUILDER';
  }


  // =====================================================
  // LOGIN
  // =====================================================

  login(): void {
    this.showBuilder = true;
  }

  enterWithoutLogin(): void {
    this.showBuilder = true;
  }


  // =====================================================
  // UNIQUE BUILDER ID
  // =====================================================

  createBuilderId(): string {

    /*
     * crypto.randomUUID() creates a strong random UUID.
     *
     * Example:
     * 550e8400-e29b-41d4-a716-446655440000
     *
     * We take random characters from it and create:
     *
     * HH-GOA-7KQX9M
     *
     * This is much better than Math.random()
     * for generating visitor IDs.
     */

    const uuid = crypto.randomUUID()
      .replace(/-/g, '')
      .toUpperCase();

    const chars =
      'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

    let result = '';

    for (let i = 0; i < 6; i++) {

      const index =
        parseInt(uuid.substring(i * 2, i * 2 + 2), 16)
        % chars.length;

      result += chars[index];
    }

    return `HH-GOA-${result}`;
  }


  // =====================================================
  // PHOTO UPLOAD
  // =====================================================

  onPhotoSelected(event: Event): void {

    const input =
      event.target as HTMLInputElement;

    if (!input.files || input.files.length === 0) {
      return;
    }

    const file = input.files[0];


    // ---------------------------------------------------
    // Check image type
    // ---------------------------------------------------

    if (!file.type.startsWith('image/')) {

      alert(
        'Please select a JPG, PNG or WEBP image.'
      );

      input.value = '';

      return;
    }


    // ---------------------------------------------------
    // Maximum file size: 10 MB
    // ---------------------------------------------------

    if (file.size > 10 * 1024 * 1024) {

      alert(
        'Please choose an image smaller than 10 MB.'
      );

      input.value = '';

      return;
    }


    // ---------------------------------------------------
    // Read photo immediately
    // ---------------------------------------------------

    const reader = new FileReader();


    reader.onload = () => {

      this.photoUrl =
        reader.result as string;

      console.log(
        'Builder photo loaded successfully.'
      );
    };


    reader.onerror = () => {

      console.error(
        'Unable to read selected image.'
      );

      this.photoUrl = '';

      alert(
        'Unable to read this image. Please try another photo.'
      );
    };


    reader.readAsDataURL(file);
  }


  // =====================================================
  // RESET CARD
  // =====================================================

  resetCard(): void {

    this.builderName = '';

    this.role = 'AI Builder';

    this.stack = '';

    this.vibe = 'Ship Fast';

    this.photoUrl = '';

    /*
     * Generate a completely new Builder ID
     * when the user resets the card.
     */

    this.builderId =
      this.createBuilderId();
  }


  // =====================================================
  // DOWNLOAD BUILDER ID
  // =====================================================

  async downloadCard(): Promise<void> {

    const card =
      document.querySelector(
        '.builder-card'
      ) as HTMLElement | null;


    if (!card) {

      alert(
        'Builder card is not ready yet.'
      );

      return;
    }


    try {

      /*
       * Give Angular/browser a moment to finish
       * rendering the selected photo.
       */

      await new Promise<void>((resolve) => {

        setTimeout(() => {
          resolve();
        }, 300);

      });


      /*
       * Make sure all images inside the card
       * have finished loading.
       */

      const images =
        Array.from(
          card.querySelectorAll('img')
        );


      await Promise.all(

        images.map((img) => {

          if (img.complete) {
            return Promise.resolve();
          }

          return new Promise<void>((resolve) => {

            img.onload = () => resolve();

            img.onerror = () => resolve();

          });

        })

      );


      // -------------------------------------------------
      // Render card
      // -------------------------------------------------

      const canvas =
        await html2canvas(card, {

          backgroundColor: null,

          scale: 2,

          useCORS: true,

          allowTaint: false,

          logging: false,

          imageTimeout: 15000,

          removeContainer: true,
        });


      // -------------------------------------------------
      // Create download
      // -------------------------------------------------

      const link =
        document.createElement('a');


      const safeName =
        this.builderName
          .trim()
          .replace(
            /[^a-zA-Z0-9]+/g,
            '-'
          )
          .replace(
            /^-|-$/g,
            ''
          )
          || 'builder';


      link.download =
        `HH-Goa-Builder-${safeName}-${this.builderId}.png`;


      link.href =
        canvas.toDataURL(
          'image/png'
        );


      link.click();


    } catch (error) {

      console.error(
        'Builder card generation failed:',
        error
      );


      alert(
        'Could not generate the Builder ID. Please try again.'
      );
    }
  }


  // =====================================================
  // SHARE TO X
  // =====================================================

  shareToX(): void {

    const name =
      this.builderName.trim()
      || 'a HackerHouse Goa builder';


    const text =
      `Just built my HackerHouse Goa Builder ID 🌴\n\n` +

      `${name} · ${this.role} · ${this.builderTitle}\n` +

      `${this.stack
        ? this.stack + '\n'
        : ''
      }` +

      `Builder ID: ${this.builderId}\n\n` +

      `#FrameInGoa #HHGoa2026`;


    const url =
      'https://twitter.com/intent/tweet?text='
      + encodeURIComponent(text);


    window.open(
      url,
      '_blank',
      'noopener,noreferrer'
    );
  }
}