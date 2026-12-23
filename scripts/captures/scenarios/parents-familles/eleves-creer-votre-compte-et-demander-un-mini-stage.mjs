// Captures de articles/parents-familles/eleves-creer-votre-compte-et-demander-un-mini-stage.md
//
// L'article numérote chacune de ses deux parties à partir de 1 : les encadrés suivent la
// numérotation de la partie illustrée.
//
// Rien n'est envoyé : les deux formulaires sont remplis, jamais soumis.

import { BASE_URL, bringIntoView, settle, withPublicPage, withSession } from '../../lib.mjs';

const ARTICLE = 'parents-familles/eleves-creer-votre-compte-et-demander-un-mini-stage';
const OFFRE = 'd0c5a000-0000-4000-8000-000000000311'; // Cuisine et restauration, J+10

await withPublicPage(ARTICLE, async ({ page, shoot }) => {
  await page.goto(`${BASE_URL}/signup`);
  await settle(page);
  const eleve = page.getByText('Trouvez un mini-stage et préinscrivez-vous');
  // La carte entière, pas sa seule description.
  await shoot.screen('1-choisir-la-carte-eleve', [[2, page.getByRole('button').filter({ has: eleve })]]);

  await eleve.click();
  await settle(page);
  await page.fill('#su-last', 'Haddad');
  await page.fill('#su-first', 'Yanis');
  await page.fill('#su-phone', '0612345678');
  await settle(page);
  await shoot.screen('2-vos-coordonnees', [
    [3, page.locator('#su-last')],
    [3, page.locator('#su-first')],
    [3, page.locator('#su-phone')],
  ]);

  await page.getByRole('button', { name: 'Continuer' }).click();
  await settle(page);
  await page.fill('#su-email', 'yanis.haddad@demo.bacastages.fr');
  await page.fill('#su-pwd', 'Mini-Stages-2026!');
  await page.fill('#su-pwd2', 'Mini-Stages-2026!');
  await settle(page);
  await shoot.screen('3-securisez-votre-compte', [
    [4, page.locator('#su-email')],
    [5, page.locator('#su-pwd')],
    [5, page.locator('#su-pwd2')],
  ]);

  await page.getByRole('button', { name: 'Continuer' }).click();
  await settle(page);
  const search = page.getByPlaceholder('Rechercher une école...');
  await search.click();
  await search.pressSequentially('Coteaux', { delay: 60 });
  const resultat = page.locator('[cmdk-item]').filter({ hasText: 'Lycée polyvalent des Coteaux' }).first();
  await resultat.waitFor({ timeout: 20_000 });
  await settle(page);
  await shoot.screen('4-votre-etablissement-actuel', [[6, resultat]]);

  await resultat.click();
  const confirmation = page.getByRole('dialog').filter({ hasText: 'Vérifiez votre sélection' });
  await confirmation.waitFor({ timeout: 15_000 });
  await settle(page);
  await confirmation.getByRole('button', { name: /^Oui/ }).click();
  await settle(page);
  const consent = page.locator('label').filter({ hasText: "J'accepte les conditions" });
  await consent.scrollIntoViewIfNeeded();
  await consent.click();
  await settle(page);
  await shoot.screen('5-creer-mon-compte', [
    [7, consent],
    [8, page.getByRole('button', { name: 'Créer mon compte' })],
  ]);
});

await withSession('yanis.haddad', ARTICLE, async ({ page, shoot }) => {
  await page.goto(`${BASE_URL}/announcements/${OFFRE}`);
  await settle(page);
  const inscrire = page.getByRole('link', { name: "S'inscrire" });
  await inscrire.waitFor({ timeout: 20_000 });
  await settle(page);
  await shoot.screen('6-s-inscrire-depuis-la-fiche', [[2, inscrire]]);

  await inscrire.click();
  await page.waitForURL(/\/signup$/, { timeout: 60_000 });
  await settle(page);
  const nom = page.locator('input[name="studentLastName"]');
  const prenom = page.locator('input[name="studentFirstName"]');
  const classe = page.locator('input[name="studentClass"]');
  await nom.waitFor({ timeout: 20_000 });
  await nom.fill('Haddad');
  await prenom.fill('Yanis');
  await classe.fill('2de 4');
  await bringIntoView(classe);
  await settle(page);
  await shoot.screen('7-vos-informations', [
    [3, nom],
    [3, prenom],
    [3, classe],
    [4, page.getByRole('button', { name: 'Non pour tout' })],
  ]);

  const aNotifier = page.locator('input[name="notificationProfEmail"]');
  await aNotifier.fill('vie-scolaire.coteaux@demo.bacastages.fr');
  const envoyer = page.getByRole('button', { name: 'Préinscrire' });
  await bringIntoView(page.locator('input[name="parentEmail"]'));
  await settle(page);
  await shoot.screen('8-qui-prevenir-et-l-envoi', [
    [5, aNotifier],
    [6, page.locator('input[name="parentEmail"]')],
    [6, page.locator('input[name="studentEmail"]')],
    [7, envoyer],
  ]);
}, { height: 1300 });
