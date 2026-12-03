import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  LuBinary,
  LuCircleAlert,
  LuGlobe,
  LuNetwork,
  LuRouter,
} from 'react-icons/lu'

export const Route = createFileRoute('/app/ip-calc')({
  component: RouteComponent,
})

type SubnetResult = {
  address: string
  cidr: string
  network: string
  broadcast: string
  subnetMask: string
  wildcardMask: string
  firstHost: string
  lastHost: string
  totalAddresses: number
  usableHosts: number
}

const initialAddress = '192.168.1.10/24'

function ipToNumber(octets: number[]) {
  return octets.reduce((address, octet) => address * 256 + octet, 0)
}

function numberToIp(address: number) {
  return [
    Math.floor(address / 16_777_216) % 256,
    Math.floor(address / 65_536) % 256,
    Math.floor(address / 256) % 256,
    address % 256,
  ].join('.')
}

function calculateSubnet(value: string): SubnetResult {
  const [addressInput, prefixInput, extra] = value.trim().split('/')
  if (!addressInput || !prefixInput || extra !== undefined) {
    throw new Error(
      'Enter an IPv4 address with a CIDR prefix, for example 192.168.1.10/24.',
    )
  }

  const octetStrings = addressInput.split('.')
  if (
    octetStrings.length !== 4 ||
    octetStrings.some((octet) => !/^\d{1,3}$/.test(octet))
  ) {
    throw new Error('Enter a valid IPv4 address with four numeric octets.')
  }

  const octets = octetStrings.map(Number)
  if (octets.some((octet) => octet < 0 || octet > 255)) {
    throw new Error('Each IPv4 octet must be between 0 and 255.')
  }

  if (!/^\d{1,2}$/.test(prefixInput)) {
    throw new Error('The CIDR prefix must be a whole number from 0 to 32.')
  }
  const prefix = Number(prefixInput)
  if (prefix < 0 || prefix > 32) {
    throw new Error('The CIDR prefix must be between 0 and 32.')
  }

  const address = ipToNumber(octets)
  const mask = prefix === 0 ? 0 : (0xffff_ffff << (32 - prefix)) >>> 0
  const network = (address & mask) >>> 0
  const broadcast = (network | (~mask >>> 0)) >>> 0
  const totalAddresses = 2 ** (32 - prefix)
  const usableHosts = prefix >= 31 ? totalAddresses : totalAddresses - 2
  const firstHost = prefix >= 31 ? network : network + 1
  const lastHost = prefix >= 31 ? broadcast : broadcast - 1

  return {
    address: octets.join('.'),
    cidr: `${numberToIp(network)}/${prefix}`,
    network: numberToIp(network),
    broadcast: numberToIp(broadcast),
    subnetMask: numberToIp(mask),
    wildcardMask: numberToIp(~mask >>> 0),
    firstHost: numberToIp(firstHost),
    lastHost: numberToIp(lastHost),
    totalAddresses,
    usableHosts,
  }
}

const resultFields: { label: string; key: keyof SubnetResult }[] = [
  { label: 'Network address', key: 'network' },
  { label: 'Broadcast address', key: 'broadcast' },
  { label: 'Subnet mask', key: 'subnetMask' },
  { label: 'Wildcard mask', key: 'wildcardMask' },
  { label: 'First usable host', key: 'firstHost' },
  { label: 'Last usable host', key: 'lastHost' },
]

function RouteComponent() {
  const [address, setAddress] = useState(initialAddress)
  const [result, setResult] = useState<SubnetResult>(() =>
    calculateSubnet(initialAddress),
  )
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      setResult(calculateSubnet(address))
      setError('')
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : 'Unable to calculate this network. Check the address and try again.',
      )
    }
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8 flex items-center gap-3">
        <div className="grid size-12 place-items-center rounded-2xl bg-primary text-primary-content">
          <LuNetwork aria-hidden="true" className="size-6" />
        </div>
        <div>
          <p className="text-sm text-base-content/60">Network toolkit</p>
          <h1 className="text-2xl font-bold tracking-tight">
            IPv4 subnet calculator
          </h1>
        </div>
      </div>

      <form
        className="card border border-base-300 bg-base-100 shadow-sm"
        onSubmit={handleSubmit}
      >
        <div className="card-body gap-5">
          <div>
            <label className="label" htmlFor="ipv4-cidr">
              <span className="label-text font-semibold">
                IPv4 address / CIDR
              </span>
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                autoComplete="off"
                className="input input-bordered min-w-0 flex-1 font-mono"
                id="ipv4-cidr"
                onChange={(event) => setAddress(event.target.value)}
                placeholder="192.168.1.10/24"
                spellCheck={false}
                value={address}
              />
              <button className="btn btn-primary sm:min-w-36" type="submit">
                Calculate
              </button>
            </div>
            <p className="mt-2 text-xs text-base-content/60">
              Enter an IPv4 address and prefix, from <code>/0</code> to{' '}
              <code>/32</code>.
            </p>
          </div>
          {error && (
            <div className="alert alert-error text-sm" role="alert">
              <LuCircleAlert aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}
        </div>
      </form>

      <section aria-live="polite" className="mt-6">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Calculation result
            </p>
            <h2 className="mt-1 font-mono text-lg font-semibold">
              {result.cidr}
            </h2>
          </div>
          <span className="badge badge-outline gap-1.5">
            <LuGlobe aria-hidden="true" />
            IPv4
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {resultFields.map(({ label, key }) => (
            <article
              className="card border border-base-300 bg-base-100 shadow-sm"
              key={key}
            >
              <div className="card-body gap-2 p-4">
                <h3 className="text-xs text-base-content/60">{label}</h3>
                <p className="m-0 break-all font-mono text-sm font-semibold">
                  {result[key]}
                </p>
              </div>
            </article>
          ))}
          <article className="card border border-base-300 bg-base-100 shadow-sm">
            <div className="card-body gap-2 p-4">
              <h3 className="flex items-center gap-2 text-xs text-base-content/60">
                <LuBinary aria-hidden="true" />
                Total addresses
              </h3>
              <p className="m-0 font-mono text-sm font-semibold">
                {result.totalAddresses.toLocaleString()}
              </p>
            </div>
          </article>
          <article className="card border border-base-300 bg-base-100 shadow-sm">
            <div className="card-body gap-2 p-4">
              <h3 className="flex items-center gap-2 text-xs text-base-content/60">
                <LuRouter aria-hidden="true" />
                Usable hosts
              </h3>
              <p className="m-0 font-mono text-sm font-semibold">
                {result.usableHosts.toLocaleString()}
              </p>
            </div>
          </article>
        </div>
        <p className="mt-4 text-xs leading-5 text-base-content/50">
          /31 networks count both addresses as usable for point-to-point links;
          /32 represents a single host.
        </p>
      </section>
    </div>
  )
}
