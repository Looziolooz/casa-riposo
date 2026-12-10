# Messa online di casaprotettamaida.it — scaletta per l'incontro col cliente

Tutti gli account sono **del cliente** (Resend, Google, Aruba), creati con lui sulla sua email
casaprotettamaida@gmail.com. Solo **Vercel** è tuo. Dove possibile, fatti aggiungere come utente: così dopo
puoi controllare senza chiedergli la password.

Tempo totale: circa un'ora. Serve il cliente con il telefono (per i codici di verifica di Gmail e Aruba) e le
credenziali Aruba.

---

## 0. Prima di uscire (tu, 5 minuti)

- [ ] `vercel login` sul tuo PC (la sessione era scaduta).
- [ ] Vercel → progetto **casa-riposo** → Settings → Domains: controlla che i valori richiesti siano ancora
      **A `@` → `216.150.1.1` e `216.150.16.1`** e **CNAME `www` → `807f47ff12a47491.vercel-dns-016.com`**. Se Vercel ne mostra
      altri, usa quelli.
- [ ] Porta [PRIVACY-BOZZA.md](PRIVACY-BOZZA.md) (stampata o in PDF) per il cliente e il suo consulente.

## 1. Approvazioni (10 minuti)

Apri casa-riposo.vercel.app sul suo telefono e chiedi:

- [ ] «Le foto con le persone sono generate al computer partendo dalle foto vere della struttura. Il bollino AI*
      e la nota lo dichiarano, come chiede la legge. Le approva?»
- [ ] «I testi sono giusti? Mancano servizi o professioni, o ce n'è qualcuno che non avete?»
- [ ] «Telefono, indirizzo ed email sono quelli giusti?»
- [ ] «A quale email devono arrivare le richieste di visita?» (di solito casaprotettamaida@gmail.com)
- [ ] «Chi richiama le famiglie, e in quanto tempo?»

## 2. Privacy (5 minuti)

- [ ] Consegna la bozza: «È l'informativa del sito, già scritta su come funziona davvero. Va solo controllata:
      dati della società, PEC, per quanto tenete le richieste. Se avete un consulente privacy, gliela giri.»
- [ ] Segna la PEC e se c'è un DPO.

Finché l'informativa non è approvata il form resta spento: la pagina Prenota invita a telefonare. **Si può andare
online lo stesso.**

## 3. Resend — l'account che spedisce le richieste (15 minuti)

Sul computer, con il cliente accanto:

- [ ] resend.com → **Sign up** → «Continue with Google» con casaprotettamaida@gmail.com (o email e password, e il
      cliente conferma dal suo Gmail).
- [ ] **Domains → Add Domain** → `casaprotettamaida.it`, regione **EU (Ireland, eu-west-1)**.
- [ ] Resend mostra 3 record DNS (più uno facoltativo, DMARC). **Lascia aperta questa pagina**: li inserisci in
      Aruba al punto 5. Di solito sono:

      | Tipo | Nome | Valore |
      |---|---|---|
      | MX (priorità 10) | `send` | `feedback-smtp.eu-west-1.amazonses.com` |
      | TXT | `send` | `v=spf1 include:amazonses.com ~all` |
      | TXT | `resend._domainkey` | `p=MIGfMA0G…` (lungo, copialo tutto) |

- [ ] **Settings → Team → Invite**: aggiungi la tua email. Accetta l'invito: da lì in poi la chiave API la crei
      tu, quando serve (punto 8), senza disturbare il cliente.

## 4. Google Search Console (5 minuti)

Con l'account Google del cliente:

- [ ] search.google.com/search-console → **Aggiungi proprietà → Dominio** → `casaprotettamaida.it`.
- [ ] Copia il record **TXT** `google-site-verification=…` (lo inserisci in Aruba al punto 5). Non premere ancora
      «Verifica».
- [ ] Dopo la verifica (punto 7): **Impostazioni → Utenti e autorizzazioni → Aggiungi utente** → la tua email,
      permesso «Completo».

## 5. Aruba — il collegamento del dominio (15 minuti)

Area Clienti Aruba (credenziali del cliente) → **Domini** → `casaprotettamaida.it` → **Gestione DNS**
(le voci possono chiamarsi in modo leggermente diverso).

**Da modificare**

| Tipo | Nome | Adesso | Diventa |
|---|---|---|---|
| A | `@` (dominio nudo) | `62.149.128.40` | `216.150.1.1` |
| A | `@` (secondo record, da aggiungere) | — | `216.150.16.1` |
| CNAME | `www` | `casaprotettamaida.it.` | `807f47ff12a47491.vercel-dns-016.com` |

**Da aggiungere**

| Tipo | Nome | Valore |
|---|---|---|
| TXT | `@` | `google-site-verification=…` (punto 4) — **in aggiunta** al TXT SPF che c'è già |
| MX, TXT, TXT | `send`, `send`, `resend._domainkey` | quelli di Resend (punto 3) |

**Da NON toccare** — servono alla posta Aruba:
MX `@` → `mx.casaprotettamaida.it`, il record `mx`, il TXT `v=spf1 include:_spf.aruba.it ~all`, e gli altri
record di posta (`mail`, `pop`, `smtp`, `webmail`…).

Se Aruba non lascia cambiare il record A perché c'è un servizio attivo (parcheggio, reindirizzamento, hosting),
va disattivato prima quel servizio.

Salva. La propagazione richiede da pochi minuti a qualche ora.

## 6. Vercel (tu, 2 minuti)

Progetto **casa-riposo** → Settings → Environment Variables: controlla che `NEXT_PUBLIC_SITE_URL` sia
`https://casaprotettamaida.it`.

Le variabili del form **non metterle ancora**: appena ci sono, il deploy successivo (anche per un'altra modifica)
accende il form, e il form va acceso solo insieme all'informativa approvata (punto 8).

## 7. Verifiche (quando i DNS si sono propagati)

- [ ] Vercel → Domains: entrambi i domini **Valid Configuration**, HTTPS attivo.
- [ ] https://www.casaprotettamaida.it si apre; https://casaprotettamaida.it porta lì (l'indirizzo principale è quello con `www`).
- [ ] Resend → Domains → **Verify**: diventa «Verified».
- [ ] Search Console → **Verifica**; poi **Sitemap** → `sitemap.xml` → Invia.
- [ ] Scheda Google del cliente → Modifica profilo → **Sito web** → `https://casaprotettamaida.it`.

## 8. Accensione del form (dopo l'informativa approvata)

1. Pubblico l'informativa approvata sul sito (pagine Privacy e Cookie).
2. Resend (sei nel team del cliente) → **API Keys → Create API Key** → nome `sito`, permesso **Sending access**,
   dominio `casaprotettamaida.it`. La chiave si vede una volta sola: incollala subito in Vercel.
3. Vercel → Settings → Environment Variables, ambiente **Production**:

   | Nome | Valore |
   |---|---|
   | `RESEND_API_KEY` | la chiave appena creata |
   | `CONTACT_EMAIL_FROM` | `Casa Protetta San Francesco di Paola <sito@casaprotettamaida.it>` |
   | `CONTACT_EMAIL_TO` | l'email scelta al punto 1 |

4. Redeploy.
5. **Prova con il cliente al telefono**: invii una richiesta dal sito e lui controlla che l'email arrivi. Se finisce
   nello spam, la segna come «Non è spam».

---

**Non bloccano la messa online:** recensioni automatiche da Google (serve una carta su Google Cloud), anno di
fondazione, orari di visita, documenti per l'ASP, rette, foto vere del personale.
