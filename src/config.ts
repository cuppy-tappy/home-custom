import { Injectable } from '@angular/core'
import { ConfigProvider } from 'tabby-core'

/** @hidden */
@Injectable()
export class ConnectionManagerConfigProvider extends ConfigProvider {
    defaults = {
        connectionManager: {
            groups: [],
            hosts: [],
            sortMode: 'lastConnected',
            viewMode: 'grid',
        },
        hotkeys: {
            'connection-manager-open': [],
        },
    }
}
