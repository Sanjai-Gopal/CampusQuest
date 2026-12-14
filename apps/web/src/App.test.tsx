import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import App from './App';
import { RetroButton } from './components/RetroButton';
import { RetroCard } from './components/RetroCard';

describe('App shell and 5-tab routing', () => {
  it('renders the application heading and hides Admin tab for student role', () => {
    const html = renderToStaticMarkup(<App initialPath="/explore" initialRole="student" />);
    expect(html).toContain('CampusQuest: Jhalwa Edition');
    expect(html).toContain('Explore Jhalwa');
    expect(html).toContain('/map');
    expect(html).toContain('/eats');
    expect(html).toContain('/profile');
    expect(html).not.toContain('href="/admin"');
  });

  it('shows Admin tab and renders Moderator Console when role is moderator', () => {
    const html = renderToStaticMarkup(<App initialPath="/admin" initialRole="moderator" />);
    expect(html).toContain('href="/admin"');
    expect(html).toContain('Moderator Console');
  });

  it('redirects non-moderator /admin route safely to Explore', () => {
    const html = renderToStaticMarkup(<App initialPath="/admin" initialRole="student" />);
    expect(html).toContain('Explore Jhalwa');
    expect(html).not.toContain('Moderator Console');
  });

  it('renders Map, Eats, and Profile routes cleanly', () => {
    expect(renderToStaticMarkup(<App initialPath="/map" />)).toContain('Interactive Campus Map');
    expect(renderToStaticMarkup(<App initialPath="/eats" />)).toContain('Campus &amp; Jhalwa Eats');
    expect(renderToStaticMarkup(<App initialPath="/profile" />)).toContain('Explorer Profile');
  });

  it('applies day/night theme attributes and renders RetroCard and RetroButton', () => {
    const dayHtml = renderToStaticMarkup(<App initialPath="/explore" initialTheme="day" />);
    const nightHtml = renderToStaticMarkup(<App initialPath="/explore" initialTheme="night" />);
    expect(dayHtml).toContain('data-theme="day"');
    expect(nightHtml).toContain('data-theme="night"');

    const cardHtml = renderToStaticMarkup(
      <RetroCard title="Night Canteen" badge="OPEN" badgeTone="open">
        <RetroButton variant="success">Claim +20 XP</RetroButton>
      </RetroCard>
    );
    expect(cardHtml).toContain('nes-container');
    expect(cardHtml).toContain('cq-badge-open');
    expect(cardHtml).toContain('nes-btn is-success');
  });
});
