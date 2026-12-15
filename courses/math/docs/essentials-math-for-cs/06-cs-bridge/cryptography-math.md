# Cryptography Math

## Motivation

TLS, password hashing, JWTs’ asymmetric cousins, and secure messaging rest on a short list of number-theoretic hard problems. You need the mathematical interface: what is easy, what is believed hard, and which constructions use which assumption—not how to invent ciphers.

## Core definitions and notation

Build on [Number theory](../02-discrete/number-theory.md).

### Easy vs hard (computational view)

| Operation | Cost (typical) |
|-----------|----------------|
| Modular multiply / add | Efficient |
| Modular exponentiation $a^e\bmod n$ | Efficient ($O(\log e)$ muls) |
| GCD / modular inverse (when exists) | Efficient |
| Factoring large $n=pq$ | Believed hard for large random primes |
| Discrete log: given $g,g^x\bmod p$, find $x$ | Believed hard in good groups |
| Integer $\log$ / ordinary logs | Easy (not the discrete log) |

Cryptography turns one-wayness into protocols. Hardness is conditional: nobody has proved these problems hard, and such a proof would also settle P ≠ NP.

### RSA sketch

1. Choose large primes $p,q$, set $n=pq$, $\varphi(n)=(p-1)(q-1)$
2. Pick $e$ coprime to $\varphi(n)$; decrypt exponent $d\equiv e^{-1}\pmod{\varphi(n)}$
3. Public key $(n,e)$; private $d$
4. Encrypt: $c\equiv m^e\pmod{n}$; decrypt: $m\equiv c^d\pmod{n}$

Correctness uses Euler’s theorem (with care for messages coprime to $n$; CRT gives full correctness). Security intuition: recovering $d$ from $(n,e)$ is related to factoring $n$.

**Padding matters:** textbook RSA is malleable / insecure; real systems use OAEP / PSS. Math hardness ≠ safe API.

### Diffie–Hellman sketch

Public parameters: prime $p$, generator $g$ of a subgroup.  
Alice secret $a$, sends $A=g^a$; Bob secret $b$, sends $B=g^b$.  
Shared secret $B^a=A^b=g^{ab}\bmod p$.

Eavesdropper sees $g,g^a,g^b$; computing $g^{ab}$ is the **CDH** problem; discrete log would suffice to break it.

### Elliptic curves (awareness)

Elliptic-curve groups give smaller keys for comparable conjectured security (ECDH, ECDSA, Ed25519). Same discrete-log idea; different group law. Engineers use vetted curves; they do not invent their own.

### Symmetric crypto math lite

- **PRFs / block ciphers:** scramble with secret key; security via design + cryptanalysis, not a single NP-complete reduction in practice
- **Hash functions:** $H:\{0,1\}^*\to\{0,1\}^n$; want preimage resistance, second-preimage resistance, collision resistance
- **Birthday bound:** collision expected by $\sim 2^{n/2}$ queries — why 256-bit hashes are common when you want 128-bit collision security

### Authenticity vs secrecy

- Encryption ≈ confidentiality
- MAC / signature ≈ integrity + authenticity
- Signatures use private key to sign, public key to verify (RSA/ECDSA/EdDSA variants)

## Key theorems / identities

- Euler / Fermat underwrite RSA exponents
- CRT optimizes RSA private ops (compute mod $p$ and $q$)
- **Birthday paradox** → collision complexity $\Theta(2^{n/2})$
- Hybrid argument / reduction style proofs (awareness): “if you break scheme S, you break primitive P”

## Worked CS examples

### 0. Toy RSA (worked end-to-end)

- $p=5$, $q=11$, $n=55$, $\varphi(n)=4\cdot 10=40$
- Choose $e=3$ ($\gcd(3,40)=1$). Find $d$ with $3d\equiv 1\pmod{40}$: $d=27$ because $3\cdot 27=81\equiv 1\pmod{40}$.
- Message $m=7$. Ciphertext $c\equiv 7^3=343\equiv 13\pmod{55}$ ($343-6\cdot 55=13$).
- Decrypt: $13^{27}\bmod 55$. Via CRT: $13^{27}\equiv 2\pmod{5}$ and $13^{27}\equiv 7\pmod{11}$, so $13^{27}\equiv 7\pmod{55}$.

Public $(55,3)$; private $27$. Scaling this to 2048-bit $n$ is the engineering/crypto jump—padding required in production.

### 1. Password storage

Store $\mathrm{hash}(\mathrm{salt}\|\mathrm{password})$ with slow KDF (bcrypt/scrypt/Argon2), not raw SHA once. Math: preimage resistance + cost parameter to throttle brute force.

### 2. TLS handshake intuition

ECDHE for forward-secret key agreement (DH family) + signatures for authentication + symmetric AEAD for bulk data. Layers match the easy/hard table.

### 3. Commitments and Merkle trees

Hash trees: collision resistance ⇒ cannot swap a leaf without changing the root. Used in Git, blockchains, transparency logs.

### 4. Modular exponentiation in code

`pow(base, exp, mod)` is the algorithmic heart of RSA/DH. Timing side channels are engineering; the math is square-and-multiply.

### 5. Timing of “break RSA”

Bit length recommendations grow over time as factoring cost and hardware improve—security is an economic/computational race, not a forever theorem.

## Common pitfalls

- Rolling your own crypto protocol
- Textbook RSA without padding
- Using short moduli / bad primes / reused nonces (ECDSA nonce reuse is catastrophic)
- Confusing encoding (Base64) with encryption
- Assuming HTTPS means the application-level token design is safe
- Thinking discrete log is hard in *every* group (small-order / smooth-order groups are weak)

## Practice checklist

- [ ] Compute a toy RSA example with tiny primes (e.g. $p=5,q=11$) end-to-end
- [ ] Explain why factoring $n$ lets you compute $\varphi(n)$ and then $d$
- [ ] State Diffie–Hellman messages and the shared secret algebraically
- [ ] Compute birthday collision scale for 128-bit vs 256-bit hashes
- [ ] List what is public vs secret in RSA and in DH

## Next

Return to [section README](README.md) and the [curriculum root](../README.md). You now have the essentials map—deepen by need.
